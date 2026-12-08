*This project has been created as part of the 42 curriculum by yoel-you, nchagour, klamachi, makarkao.*

# RedDrop

[![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Java](https://img.shields.io/badge/Java_21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/projects/jdk/21/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Caddy](https://img.shields.io/badge/Caddy-1F88C0?style=for-the-badge&logo=caddy&logoColor=white)](https://caddyserver.com/)

**Connecting blood donors with transfusion centres across Morocco.**

## Table of contents

- [Description](#description)
- [Instructions](#instructions)
  - [Prerequisites](#prerequisites)
  - [Configuration (.env)](#configuration-env)
  - [Install and run](#install-and-run)
  - [Test accounts](#test-accounts)
  - [Make commands](#make-commands)
  - [Developing the frontend](#developing-the-frontend)
- [Resources](#resources)
  - [AI usage](#ai-usage)
- [Team Information](#team-information)
- [Project Management](#project-management)
- [Technical Stack](#technical-stack)
- [Database Schema](#database-schema)
- [Features List](#features-list)
- [Modules](#modules)
- [Individual Contributions](#individual-contributions)
- [Project structure](#project-structure)
- [License](#license)

---

## Description

### The problem
A
Morocco needs more volunteer blood donors. People who would give blood often don't know where the nearest transfusion centre is, when it is open, whether they are eligible, or when they may donate again after a previous donation. Centres, on their side, cannot plan a day whose donors they cannot predict.

### What RedDrop does

**RedDrop** is a web platform that connects donors with transfusion centres:

- A **donor** searches centres by city, answers a short eligibility questionnaire, and books a time slot.
- When the donor comes and gives blood, the centre's **staff** confirm the donation in one click. This updates the donor's history, starts the waiting period (90 days by default), awards badges and notifies the donor.
- An **administrator** manages the centres, the users and the staff assigned to each centre, and follows activity on an analytics dashboard.

Slot availability, appointment activity on the staff board, analytics after appointment or stock changes, and supported notifications update live while connected. The WebSocket client reconnects automatically. An open dashboard can stay stale if it misses a change during a disconnection.

### The two core flows

```
Booking:     city → centres nearby → pick a slot → eligibility questionnaire → confirm → booked

Validation:  donor gives blood → staff confirm it → appointment COMPLETED_AND_VALIDATED
                                                  → donations count + 1
                                                  → next eligible date = confirmation date + configured waiting period
                                                  → badges unlocked, donor notified
```

### Key features

| For donors                                      | For centre staff                                 | For administrators                  |
| ----------------------------------------------- | ------------------------------------------------ | ----------------------------------- |
| Find centres by city                            | Daily board of expected donors, live             | Create, edit and delete centres     |
| Eligibility questionnaire with clear reasons    | **Confirm a donation**                     | Assign and remove staff             |
| Book, and cancel up to 2 h before the slot      | Mark a donor absent (no-show)                    | Manage users and roles              |
| Past and upcoming appointments                  | Generate hourly slots for one day or a range     | Analytics for any centre            |
| Badges and progress to the next one             | Update the centre's blood stock                  | CSV export                          |
| Live notification bell                          | Analytics and CSV export for their own centre    |                                     |
| Sign in with e-mail, Google or 42; optional 2FA | 2FA required                                     | 2FA required                        |
| English, French and Arabic (right-to-left)      |                                                  |                                     |

---

## Instructions

### Prerequisites

| Tool                                                                      | Version                                       | Why                               |
| ------------------------------------------------------------------------- | --------------------------------------------- | --------------------------------- |
| [Docker Engine](https://docs.docker.com/engine/install/) or Docker Desktop | 24+                                           | runs the whole stack              |
| [Docker Compose v2](https://docs.docker.com/compose/install/)              | 2.20+                                         | `docker compose` (with a space) |
| [GNU Make](https://www.gnu.org/software/make/)                             | any                                           | the project commands              |
| Free local ports                                                          | `8080`, `8443` (with `.env.example`)          | Caddy (HTTP and HTTPS)   |

Nothing else is needed: the Java backend and the React frontend are built inside Docker.
To work on the frontend outside Docker you also need **Node.js 22 (22.13.0 or later in the 22.x line)** and **Java 21** (see [Developing the frontend](#developing-the-frontend)).

### Configuration (.env)

The `Makefile` and Docker Compose read a `.env` file at the repository root. It is never committed.

```bash
cp .env.example .env
```

Then open `.env` and set at least:

| Variable                                                                 | What to put                                                                                      |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `POSTGRES_PASSWORD`                                                    | any strong password (required)                                                                   |
| `JWT_SECRET`                                                           | a long random string, at least 32 bytes: `openssl rand -base64 48` (required)                  |
| `HTTP_PORT`, `HTTPS_PORT`                                              | host ports published by Caddy (`.env.example`: `8080` and `8443`)          |
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_HOST`, `POSTGRES_PORT` | example values are `reddrop`, `reddrop`, `postgres`, and `5432` on the internal Docker network                             |
| `ACCESS_TOKEN_EXPIRATION_MINUTES`, `REFRESH_TOKEN_EXPIRATION_DAYS`   | session lifetimes (`.env.example`: `60` minutes and `7` days)                                |
| `COOKIE_NAME`, `REFRESH_COOKIE_NAME`, `COOKIE_SECURE`              | auth cookie names and the `Secure` flag (defaults `accessToken`, `refreshToken`, `true`) |
| `MAX_AUTH_ATTEMPTS`, `AUTH_LOCK_MINUTES`                             | brute-force lock (defaults `5` failures → `15` minutes)                                     |
| `FRONTEND_BASE_URL`, `CORS_ALLOWED_ORIGINS`                          | the address of the app (`.env.example`: `https://localhost:8443` and `https://localhost:8443,http://localhost:4200`); they must match `HTTPS_PORT` |
| `COOLDOWN_DAYS`, `CANCELLATION_CUTOFF_HOURS`, `COOLDOWN_JOB_DELAY_MS` | donation rules: days between two donations (`90`), how late a donor may cancel (`2` hours), how often the "you can donate again" check runs (`3600000` ms = 1 hour) |
| `SEED_ENABLED` | Defaults to `true`. Demo data is created when the users table is empty. Set `false` to skip seeding. |
| `PASSWORD` | Password for the demo accounts. Set a password of at least six characters in your local `.env`. The backend requires it at startup even with `SEED_ENABLED=false`. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`                           | optional: only for "Continue with Google"                                                        |
| `FT_CLIENT_ID`, `FT_CLIENT_SECRET`                                   | optional: only for "Continue with 42"                                                            |

To serve the app on the standard ports (`https://localhost`), set `HTTP_PORT=80`, `HTTPS_PORT=443`, `FRONTEND_BASE_URL=https://localhost` and `CORS_ALLOWED_ORIGINS=https://localhost,http://localhost:4200`.

**OAuth credentials (optional).** E-mail sign-in works without them. The redirect URI must use the same address as `FRONTEND_BASE_URL` (with `.env.example`: `https://localhost:8443`).

- **Google:** in the [Google Cloud console](https://console.cloud.google.com/apis/credentials), create an *OAuth client ID* (type *Web application*) with the redirect URI `https://localhost:8443/login/oauth2/code/google`.
- **42:** in your [42 intra applications](https://profile.intra.42.fr/oauth/applications), create an application with the redirect URI `https://localhost:8443/login/oauth2/code/ft`.

### Install and run

1. Create and fill `.env` as shown above.
2. Build and start everything:

   ```bash
   make
   ```

   The first build takes a few minutes: it compiles the backend with Maven and builds the frontend with Vite. Three containers start: **caddy** (frontend + reverse proxy + HTTPS), **backend** (Spring Boot) and **postgres**. The database schema is created automatically by Flyway migrations, and demo data is added if seeding is enabled and the users table is empty. See [Test accounts](#test-accounts).
3. Open the application (with the ports of `.env.example`):

   | Service                            | URL                                                                             |
   | ---------------------------------- | ------------------------------------------------------------------------------- |
   | Web app                            | [https://localhost:8443](https://localhost:8443)                                 |
   | REST API base path                 | `https://localhost:8443/api/v1`                                                   |
   | API documentation (Swagger UI)     | [https://localhost:8443/swagger-ui.html](https://localhost:8443/swagger-ui.html) |

   Caddy creates the HTTPS certificate for `localhost` with its own local authority on the first start, so your browser asks you to accept it the first time. Open `https://localhost:8443` directly because the automatic HTTP redirect can omit the custom HTTPS port. Swagger lists the callable API endpoints.
4. Stop the services:

   ```bash
   make down
   ```

   `make fclean` also deletes the volumes: the database (all data) and Caddy's certificate.

### Test accounts

With `SEED_ENABLED=true`, RedDrop creates demo accounts when the users table is empty. The [testing guide](testing-guide.md) lists the demo account emails and scenarios. Sign in using the password you set in your local `.env`.

Set `SEED_ENABLED=false` to start a fresh database without demo accounts, including the administrator. Keep `PASSWORD` set to a value of at least six characters because the backend validates it at startup in both modes. Changing `PASSWORD` affects newly seeded accounts. Existing accounts keep their current passwords until you change them.

### Make commands

| Command                | Description                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `make` / `make up` | Build the images from the current source and start every service |
| `make down`          | Stop and remove the containers (data is kept)                    |
| `make clean`         | Same as `make down`                                              |
| `make stop`          | Stop the containers without removing them                        |
| `make logs`          | Follow the logs of every service                                 |
| `make ps`            | Show the running containers                                      |
| `make db`            | Start only PostgreSQL and wait until it is healthy               |
| `make psql`          | Open a `psql` shell inside the database container              |
| `make fclean`        | Stop everything and delete the volumes (database and certificate) |
| `make re`            | `fclean` then `up`                                           |

### Developing the frontend

Vite serves the frontend on port `4200` and proxies API and WebSocket requests to Spring Boot on `localhost:8080`. Run Spring Boot on the host for this setup. If Caddy is using host port `8080`, stop the full stack with `make down` first.

The standard Compose setup keeps PostgreSQL on its internal network. For local development only, create `docker/compose.local.yml` with this loopback port mapping:

```yaml
services:
  postgres:
    ports:
      - "127.0.0.1:5432:5432"
```

From the repository root, start PostgreSQL using both Compose files:

```bash
docker compose --env-file .env -f docker/docker-compose.yml -f docker/compose.local.yml up -d --wait postgres
```

Start Spring Boot in a second terminal. It reads the database credentials from the root `.env`:

```bash
cd backend
POSTGRES_HOST=127.0.0.1 POSTGRES_PORT=5432 ./mvnw spring-boot:run
```

Start Vite in a third terminal from the repository root:

```bash
cd Frontend
npm ci
npm run dev
```

Open `http://localhost:4200`. Use the Docker HTTPS setup above to test OAuth and the deployed cookie behavior. Run `npm run build` to type-check and build the frontend, and `npm run lint` for ESLint.

---

## Resources

### Documentation

- [Spring Boot reference](https://docs.spring.io/spring-boot/reference/)
- [Spring Security reference](https://docs.spring.io/spring-security/reference/): in particular [OAuth 2.0 Login](https://docs.spring.io/spring-security/reference/servlet/oauth2/login/index.html) and the [security filter chain architecture](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
- [Spring Data JPA reference](https://docs.spring.io/spring-data/jpa/reference/)
- [Spring WebSocket and STOMP](https://docs.spring.io/spring-framework/reference/web/websocket/stomp.html)
- [Flyway documentation](https://documentation.red-gate.com/flyway)
- [PostgreSQL documentation](https://www.postgresql.org/docs/current/): [explicit locking](https://www.postgresql.org/docs/current/explicit-locking.html) and [partial indexes](https://www.postgresql.org/docs/current/indexes-partial.html)
- [React documentation](https://react.dev/) and [React Router](https://reactrouter.com/)
- [Vite](https://vite.dev/guide/) and [Tailwind CSS](https://tailwindcss.com/docs)
- [react-i18next](https://react.i18next.com/) and [i18next](https://www.i18next.com/)
- [STOMP.js](https://stomp-js.github.io/) and [SockJS client](https://github.com/sockjs/sockjs-client)
- [Recharts](https://recharts.org/)
- [jjwt (Java JWT)](https://github.com/jwtk/jjwt) and [java-totp](https://github.com/samdjstevens/java-totp)
- [springdoc-openapi](https://springdoc.org/)
- [Caddy documentation](https://caddyserver.com/docs/): [reverse_proxy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy) and [automatic HTTPS](https://caddyserver.com/docs/automatic-https)
- [Docker Compose documentation](https://docs.docker.com/compose/)

### Standards and security

- [RFC 6749: OAuth 2.0](https://datatracker.ietf.org/doc/html/rfc6749), [RFC 7636: PKCE](https://datatracker.ietf.org/doc/html/rfc7636), [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
- [RFC 7519: JSON Web Token](https://datatracker.ietf.org/doc/html/rfc7519)
- [RFC 6238: TOTP](https://datatracker.ietf.org/doc/html/rfc6238) and the [Key URI format](https://github.com/google/google-authenticator/wiki/Key-Uri-Format) used by the 2FA QR code
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/): Authentication, Session Management, CSRF Prevention
- [42 API documentation](https://api.intra.42.fr/apidoc)

### Domain and legal

- [CNDP](https://www.cndp.ma/): Moroccan law 09-08 on personal data protection (used for the Privacy Policy and Terms of Service)
- [World Health Organization: Blood donor selection guidelines](https://www.who.int/publications/i/item/9789241548519) (eligibility rules and the interval between donations)

### AI usage

We used **ai** during the project, mainly as a learning and support tool:

- **Explanations.** Understanding unfamiliar concepts before and while implementing them: the OAuth 2.0 / OpenID Connect handshake (state, PKCE, callbacks), TOTP and backup codes, JWT and cookie security, the Spring Security filter chain, STOMP over WebSockets, React hooks, and right-to-left layouts.
- **Testing.** Preparing test scenarios and test data, exercising the API end to end (booking, cancelling, validating, realtime updates), and helping to track down the cause of bugs we found.
- **Documentation and diagrams.** Help writing and reviewing the project documentation (task plans, UML sequence and class diagrams, this README) and the Privacy Policy / Terms of Service drafts.
- **Mini projects.** Small side exercises (for example a minimal frontend against our own backend, or a TOTP calculator) to practise a concept on our own before applying it to RedDrop.

Every part of the project was reviewed, run and tested by the team, and each member can explain the code they are responsible for.

---

## Team Information

| Login              | Role(s)                                   | Responsibilities                                                                                                                                                                                                                                                                                                    |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **yoel-you** | Project Manager (Scrum Master), Developer | Organises meetings and planning, tracks progress and deadlines, removes blockers, and keeps the team's Git workflow (`CONTRIBUTING.md`). Develops the scheduling and booking backend: slots, appointments, eligibility, badges.                                                                                   |
| **nchagour** | Technical Lead, Developer                 | Leads the technical direction and the frontend architecture: routing, role guards, shared components and layouts. Designed the first database migration and built the user interface of every page. Reviews critical changes.                                                                                       |
| **klamachi** | Product Owner, Developer                  | Defines the product vision and priorities, maintains the backlog, validates completed work. Develops the centres and administration backend, blood stock, analytics and CSV export, the notification system and the WebSocket broker.                                                                               |
| **makarkao** | Product Owner, Developer                  | Defines the product vision and priorities with klamachi, validates completed work and communicates with evaluators and peers. Develops authentication and security (JWT, OAuth, 2FA), the Docker / Caddy / HTTPS infrastructure and Swagger, and connects the frontend to the backend (API client, realtime, i18n). |

---

## Project Management

- **How the team organised the work**
  - The project was split into **areas with one owner each**: platform and identity (makarkao), centres and administration (klamachi), scheduling, booking and gamification (yoel-you), and the user interface (nchagour). The backend plan alone had 28 sized tasks; the frontend work was split page by page, from UI to wiring.
  - We agreed on the **API contract and the database schema first**, so the frontend and the backend could be built in parallel (the frontend first ran against a fake API and switched to the real one).
  - The PM ran **regular meetings** to plan the next tasks, check progress and unblock people; the POs validated finished features against the product requirements.
- **Tools used for project management**
  - **GitHub**: one branch per task (`feat/…`, `fix/…`, `refactor/…`, `docs/…`), pull requests reviewed before merging into `main`, a rebase workflow to keep a linear history, and commit message conventions, all described in [`CONTRIBUTING.md`](CONTRIBUTING.md).
  - Shared task-split documents and UML diagrams to track who does what.
- **Communication channels used**: **Discord** for meetings and calls, **WhatsApp** for quick day-to-day messages.

---

## Technical Stack

### Frontend

- **React 19** with **TypeScript**: component-based UI with type safety across the API types.
- **Vite**: fast dev server with hot reload and a proxy to the backend; production build served by Caddy.
- **React Router 7**: routing with role-based guards (donor, staff, admin).
- **Tailwind CSS 4**: styling with logical properties so the layout mirrors in Arabic.
- **Axios**: one shared HTTP client sending the auth cookies, with an interceptor that refreshes an expired session and retries the request.
- **i18next / react-i18next**: English, French and Arabic.
- **Zustand**: a small shared store for the realtime connection state.
- **STOMP.js + SockJS**: realtime subscriptions.
- **Recharts**: analytics charts.

### Backend

- **Spring Boot 4** on **Java 21**, built with **Maven**: REST API organised in controllers, services, repositories and entities.
- **Spring Security**: stateless authentication with a custom JWT cookie filter, role checks with `@PreAuthorize`, JSON 401/403 answers.
- **Spring Security OAuth2 Client**: "Continue with Google" (OpenID Connect) and "Continue with 42" (OAuth 2.0).
- **jjwt**: signed access, refresh, 2FA-challenge and OAuth-registration tokens.
- **java-totp** (dev.samstevens) + **ZXing**: TOTP codes and the 2FA QR code.
- **Spring Data JPA (Hibernate)**: the ORM; **Flyway**: versioned SQL migrations.
- **Spring WebSocket (STOMP)**: realtime events, with a subscription guard.
- **Bean Validation**: request validation; a global exception handler returns one JSON error format.
- **springdoc-openapi**: Swagger UI and the OpenAPI description.

### Database

- **PostgreSQL 18**: chosen because RedDrop's data is strongly **relational** (users, centres, staff, slots, appointments, badges) and needs **transactions and constraints** that protect it: a slot can never hold more bookings than its capacity, a donor can have only one pending appointment (a partial unique index), and booking locks the slot row (`PESSIMISTIC_WRITE`) so two donors can't take the last seat at the same time.

### Infrastructure

- **Docker + Docker Compose**: one command starts the three services with the same setup on every machine.
- **Caddy**: serves the built frontend, terminates **HTTPS** (certificate for `localhost` created by Caddy's local authority on the first start and kept in a volume), redirects HTTP to HTTPS, and proxies `/api`, `/ws` (WebSocket), the OAuth routes and Swagger to the backend. Brute force is limited in the backend (see [Features List](#features-list)).

### Justification for major technical choices

- **Spring Boot + Java**: a mature, strongly typed framework with first-class security, OAuth2, JPA and WebSocket support, which fits an application handling personal health data. The backend developers wanted to deepen their Java skills.
- **React + TypeScript + Vite**: a large ecosystem, reusable components and typed API calls; Vite keeps the development loop fast.
- **PostgreSQL over NoSQL**: the data is relational and its rules (capacity, one pending appointment, unique staff assignment) are best enforced by the database itself.
- **JWT in HttpOnly cookies, no server session**: the API stays stateless; `HttpOnly` keeps the tokens away from JavaScript (XSS), `SameSite=Lax` and the CORS allow-list protect against cross-site requests, and a short-lived access token (60 minutes in `.env.example`, configurable) with a refresh token limited to `/api/v1/auth` reduces the damage of a leak.
- **STOMP over WebSockets**: topics per centre and a private queue per user fit our live features (slots, staff board, notifications) better than polling.
- **Caddy in front**: one HTTPS origin for the frontend, the API and the WebSocket, so cookies work without cross-origin problems; Caddy also handles the HTTPS certificate with no extra script.

---

## Database Schema

The schema is created by the Flyway migrations in [`backend/src/main/resources/db/migration/`](backend/src/main/resources/db/migration/). All primary keys are `UUID` (generated by `gen_random_uuid()`), and all dates are `TIMESTAMPTZ`.

```mermaid
erDiagram
    users ||--o{ accounts : "signs in with"
    users ||--o| center_staff : "works at"
    transfusion_centers ||--o{ center_staff : employs
    transfusion_centers ||--o{ blood_stock : "holds"
    transfusion_centers ||--o{ slots : offers
    slots ||--o{ appointments : "is booked by"
    users ||--o{ appointments : books
    transfusion_centers ||--o{ appointments : hosts
    users ||--o{ system_notifications : receives
    users ||--o{ user_badges : earns
    gamification_badges ||--o{ user_badges : "awarded as"

    users {
        uuid id PK
        varchar email UK
        varchar password "BCrypt hash, null for OAuth-only"
        varchar name
        varchar blood_type "A_POS ... O_NEG"
        date date_of_birth
        varchar city
        varchar role "DONOR_USER | CENTER_STAFF | SYSTEM_ADMIN"
        varchar phone_number
        boolean two_factor_enabled
        varchar two_factor_secret
        text backup_codes "JSON list of BCrypt hashes"
        varchar preferred_locale "en | fr | ar"
        timestamptz last_donation_date
        int donations_count
        timestamptz next_eligible_date
        timestamptz created_at
        timestamptz updated_at
    }
    accounts {
        uuid id PK
        uuid user_id FK
        varchar provider "google | ft"
        varchar provider_account_id
        varchar type
        timestamptz created_at
    }
    transfusion_centers {
        uuid id PK
        varchar center_name
        varchar center_city_location
        varchar physical_address
        varchar phone_number
        text opening_hours
        timestamptz created_at
        timestamptz updated_at
    }
    center_staff {
        uuid id PK
        uuid user_id FK "UNIQUE: one centre per staff"
        uuid center_id FK
        timestamptz assigned_at
    }
    blood_stock {
        uuid id PK
        uuid center_id FK
        varchar blood_type
        int quantity ">= 0"
        timestamptz last_updated
    }
    slots {
        uuid id PK
        uuid center_id FK
        timestamptz starts_at
        timestamptz ends_at
        int capacity "> 0"
        int booked_count "0 <= booked_count <= capacity"
        timestamptz created_at
    }
    appointments {
        uuid id PK
        uuid user_id FK
        uuid center_id FK
        uuid slot_id FK
        timestamptz scheduled_date_and_time
        varchar current_donation_status
        uuid validated_by_user_id FK
        timestamptz validated_at
        timestamptz created_at
    }
    system_notifications {
        uuid id PK
        uuid user_id FK
        text notification_message_text
        varchar notification_category_type
        boolean has_user_read_this_notification
        timestamptz date_send_notification
    }
    gamification_badges {
        uuid id PK
        varchar display_name UK
        varchar image_key
        int required_donations
    }
    user_badges {
        uuid id PK
        uuid user_id FK
        uuid badge_id FK
        timestamptz unlocked_at
    }
```

### Tables and key rules

| Table                                     | Purpose                                               | Key constraints                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `users`                                 | Every person: donors, centre staff and administrators | unique e-mail (the app saves e-mails in lower case); role, blood type and preferred language limited by `CHECK`                                                                                                                                                                                                                                                |
| `accounts`                              | Google / 42 accounts linked to a user                 | unique `(provider, provider_account_id)`; deleted with the user                                                                                                                                                                                                                                                               |
| `transfusion_centers`                   | The centres                                           | None                                                                                                                                                                                                                                                                                                                            |
| `center_staff`                          | Which staff member works at which centre              | a user can be assigned to **one** centre only                                                                                                                                                                                                                                                                             |
| `blood_stock`                           | Units per blood type for each centre                  | unique `(center_id, blood_type)`; quantity never negative                                                                                                                                                                                                                                                                     |
| `slots`                                 | Time slots a centre opens for donations               | unique `(center_id, starts_at)`; `ends_at > starts_at`; `booked_count <= capacity`                                                                                                                                                                                                                                        |
| `appointments`                          | A donor's booking of a slot                           | status `PENDING_WAITING_FOR_DONOR`, `COMPLETED_AND_VALIDATED`, `CANCELLED_BY_DONOR` or `DONOR_DID_NOT_SHOW_UP`; **one pending appointment per donor** (partial unique index); a donor can't hold the same slot twice, except after cancelling it (partial unique index); the slot must belong to the same centre (composite foreign key); a slot with appointments can't be deleted (`ON DELETE RESTRICT`) |
| `system_notifications`                  | The notification bell                                 | 8 categories (booked, cancelled, no-show, validated, cooldown ended, badge unlocked, staff assigned, centre updated); indexed by user and date                                                                                                                                                                                  |
| `gamification_badges` / `user_badges` | Badge definitions and the badges each donor unlocked  | a badge is unlocked once per user                                                                                                                                                                                                                                                                                               |

---

## Features List

### Authentication and accounts

| Feature                   | Description                                                                                                                                                               | Team member(s)     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| E-mail sign-up            | Creates a donor account; the password is stored as a BCrypt hash; the role is always `DONOR_USER`                                                                       | makarkao, nchagour |
| Sign-in and sessions      | Issues an access token (60 minutes in `.env.example`) and a 7-day refresh token in `HttpOnly`, `Secure`, `SameSite=Lax` cookies; the frontend refreshes the session silently              | makarkao           |
| Brute-force protection    | 5 failed attempts lock sign-in (per e-mail) or the 2FA step (per user) for 15 minutes                                          | makarkao           |
| Continue with Google / 42 | OAuth 2.0 sign-in; Google through OpenID Connect; a provider account is linked to an existing user when the verified e-mail matches                                       | makarkao           |
| OAuth profile completion  | New OAuth users complete the date of birth, city and blood type that providers don't give                                                                                 | makarkao, nchagour |
| Two-factor authentication | TOTP with a QR code and 10 single-use backup codes; enable / disable from the profile; **required for staff and admins**, who can reach nothing else until it is on | makarkao, nchagour |
| Profile                   | Personal details, password change, preferred language                                                                                                                     | makarkao, nchagour |
| Sign-out                  | Expires both cookies                                                                                                                                                      | makarkao           |

### Donor

| Feature           | Description                                                                                                                                             | Team member(s)     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| Dashboard         | Eligibility status, countdown to the next allowed donation, next appointment, badge progress                                                            | nchagour, yoel-you |
| Centre search     | Search centres by city, with each centre's next free slot and number of free slots                                                                     | klamachi, nchagour |
| Eligibility check | Evaluates the questionnaire, age and the configured cooldown before confirmation. The eligibility check returns the reason for each failed rule. | yoel-you, nchagour |
| Booking           | The backend rechecks the full questionnaire at confirmation and rejects ineligible bookings before taking a seat. The transaction locks the slot row and allows one pending appointment per donor. | yoel-you, nchagour |
| Cancellation      | Cancels a pending appointment and returns the seat in the same transaction                                                                              | yoel-you, nchagour |
| My appointments   | Upcoming and past appointments with their status                                                                                                        | yoel-you, nchagour |
| Badges            | All badges, locked and unlocked, and progress to the next one                                                                                           | yoel-you, nchagour |

### Centre staff

| Feature            | Description                                                                                                                                     | Team member(s)               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Daily board        | The day's expected donors, updated live                                                                                                         | yoel-you, nchagour, makarkao |
| Confirm a donation | Validates the appointment, updates the donor's history and next eligible date, unlocks badges and notifies the donor                            | yoel-you, nchagour, makarkao |
| Mark a no-show     | Closes a past pending appointment as "did not show up"                                                                                          | yoel-you, nchagour, makarkao |
| Slot management    | Generate 1-hour slots between a daily start and end hour, for one day or a range of up to 30 days (weekends can be skipped; existing slots and past hours are skipped; dates more than 30 days ahead are refused), delete slots nobody booked; changes pushed live | yoel-you, nchagour, makarkao |
| Blood stock        | View and update units per blood type                                                                                                            | klamachi, nchagour, makarkao |
| Centre analytics   | The analytics dashboard and CSV export scoped to their own centre                                                                               | klamachi, nchagour           |

### Administrator

| Feature           | Description                                                                                       | Team member(s)     |
| ----------------- | ------------------------------------------------------------------------------------------------- | ------------------ |
| User management   | List and search users, create, edit (including role) and delete                                   | klamachi, nchagour |
| Centre management | Create, edit and delete centres                                                                   | klamachi, nchagour |
| Staff assignment  | Assign a staff member to a centre or remove them; staff only see and manage their own centre      | klamachi, nchagour |
| Analytics         | Donations, appointments and stock of any centre (picked from a list), filterable by dates, with charts | klamachi, nchagour |
| CSV export        | Exports the appointments of a centre for a period                                                 | klamachi           |

### Cross-cutting

| Feature               | Description                                                                                                             | Team member(s)               |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Notifications         | Stored for every important event; bell with unread count, mark one or all as read; pushed live to the user              | klamachi, makarkao           |
| Realtime updates      | Slots, staff board, analytics and notifications over STOMP; events are sent only after the database transaction commits | klamachi, yoel-you, makarkao |
| Three languages + RTL | English, French and Arabic, switchable at any time and saved on the account; Arabic mirrors the whole layout            | makarkao, nchagour           |
| Public pages          | Home page, Privacy Policy and Terms of Service, 404 page                                                                | nchagour, makarkao           |
| Responsive UI         | Works on desktop, tablet and phone                                                                                      | nchagour                     |
| API documentation     | Swagger UI generated from the code                                                                                      | makarkao                     |
| HTTPS and deployment  | One-command Docker setup behind Caddy with HTTPS                                                                        | makarkao                     |

---

## Modules

Major module = 2 points, Minor module = 1 point.

| #  | Module                                                | Type  | Pts | Why we chose it                                                                                             | How it was implemented                                                                                                                                                                                                                                                                                                   | Team member(s)               |
| -- | ----------------------------------------------------- | ----- | --: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| 1  | Use a framework for both the frontend and the backend | Major |   2 | A real product with three user roles needs structure on both sides                                          | **Spring Boot** backend (controllers, services, repositories, entities) and **React** frontend (pages, shared components, hooks, typed API layer)                                                                                                                                                            | all                          |
| 2  | Real-time features using WebSockets                   | Major |   2 | Seats, the staff board and notifications change constantly; donors and staff must see it without refreshing | STOMP over SockJS; the handshake is authenticated by the same JWT cookie as the API; topics per centre (`/topic/centers/{id}/slots`, `…/appointments`, `…/analytics`) and a private queue per user. The subscription guard checks subscriptions and blocks client publishing. The server broadcasts after commit and the client automatically resubscribes after reconnecting. | klamachi, yoel-you, makarkao |
| 3  | Advanced permissions system                           | Major |   2 | Donors, staff and admins must see and do very different things, and health data must stay protected         | Three roles; `@PreAuthorize` on every protected endpoint; staff limited to their own centre on the server side; admins change roles; frontend route guards and role-based navigation; staff/admin blocked until 2FA is enabled                                                                                         | makarkao, klamachi, nchagour |
| 4  | Organization system                                   | Major |   2 | Transfusion centres are organisations with members (staff) who manage their own resources                   | Admins create centres and assign staff; staff manage their centre's slots, stock and appointments; donors browse centres                                                                                                                                                                                                 | klamachi, yoel-you, nchagour |
| 5  | Advanced analytics dashboard with data visualization  | Major |   2 | Centres and admins need to follow donations, attendance and stock to plan                                   | One dashboard endpoint whose scope is decided by the server (own centre for staff, any centre for admins), date filters, charts with Recharts, live refresh, CSV export                                                                                                                                           | klamachi, nchagour           |
| 6  | Use an ORM for the database                           | Minor |   1 | Mapping a 10-table relational model by hand would be slow and error-prone                                   | Spring Data JPA / Hibernate entities and repositories; schema versioned with Flyway                                                                                                                                                                                                                                      | yoel-you, klamachi, nchagour |
| 7  | Remote authentication with OAuth 2.0                  | Minor |   1 | Faster sign-up; 42 students and Google users don't need another password                                    | Spring `oauth2Login` with Google (OpenID Connect) and 42 (OAuth 2.0), state and PKCE; our success handler links accounts by verified e-mail or starts a short profile-completion step                                                                                                                                  | makarkao                     |
| 8  | Complete 2FA system                                   | Minor |   1 | Staff and admins see donors' personal and health data                                                       | TOTP (RFC 6238) with a QR code, 10 BCrypt-hashed single-use backup codes, enable only after a first valid code; required at sign-in (password, Google or 42); mandatory for staff and admins                                                                                                                             | makarkao                     |
| 9  | Support for multiple languages                        | Minor |   1 | Morocco's users read Arabic, French and English                                                             | i18next with three translation files (`en`, `fr`, `ar`) holding the same keys, a language switcher, the choice saved on the account, and translations for supported API error codes. Some errors, including `NOT_ELIGIBLE` and some admin errors, currently use the English fallback.                                                                                                                                                | makarkao, nchagour           |
| 10 | Right-to-left (RTL) language support                  | Minor |   1 | Arabic must read naturally, not just be translated                                                          | The document `dir` follows the language and the layout uses logical properties (`start` / `end`, `ms-*` / `me-*`), so menus, tables and icons mirror                                                                                                                                                           | makarkao, nchagour           |

### Total points

- Major modules: 5 × 2 = **10 points**
- Minor modules: 5 × 1 = **5 points**
- **Total claimed: 15 points** (14 required)

---

## Individual Contributions

### yoel-you: Scheduling, booking and gamification backend (PM, Developer)

**Contributions**

- Initialised the Spring Boot application, the core JPA entities, repositories and services, and the team's `CONTRIBUTING.md` workflow.
- Implemented the **eligibility rule engine** and its check endpoint (returns whether the donor can donate and every failed rule).
- Implemented **slots**: generate for one day or a range of days, list for donors and for staff, delete, with live events after each change.
- Implemented **appointments**: booking, the donor's appointments, cancellation, the staff day view, no-shows.
- Implemented **donation validation** and **badges** (unlock on validation, list with locked/unlocked, progress to the next badge).
- Organised meetings, planning and progress tracking as PM.

**Challenges**

1. **Two donors booking the last seat at the same time.** *Solution:* the booking reads the slot with a pessimistic write lock, checks capacity, then takes the seat in the same transaction; the database also enforces `booked_count <= capacity`.
2. **Generating many slots without duplicates.** *Solution:* slots are generated in one request for a range of days, existing ones are skipped, and dates in the past or more than 30 days ahead are refused.
3. **Pending appointments whose time has passed.** *Solution:* staff can list them and close them as no-shows, so the donor can book again.

### nchagour: User interface and frontend architecture (Tech Lead, Developer)

**Contributions**

- Wrote the first Flyway migration of the database schema.
- Set up the frontend project and built the UI of **every page**: home, sign-in / sign-up, 2FA, donor dashboard, centres, booking, appointments, badges, profile, staff board, slots, stock, analytics, admin users and centres, privacy policy.
- Built the shared component library (buttons, cards, dropdowns, tables, modals, forms, confirmation dialogs) and the authenticated layout (navbar, sidebar).
- Migrated routing to `createBrowserRouter` with **role-based guards**, and wired the donor pages (dashboard, centres, badges, appointments) to the API and i18n.

**Challenges**

1. **Keeping many pages consistent.** *Solution:* the pages were refactored onto one set of base components and layouts, so styles and behaviour are defined once.
2. **Responsive layouts for data-heavy pages** (boards, tables, dashboards). *Solution:* mobile-first layouts with flex/grid; tables and side panels adapt or collapse on small screens.
3. **Showing each role only its own pages.** *Solution:* role guards on the routes and a sidebar built from the user's role.

### klamachi: Centres, administration, analytics and notifications backend (PO, Developer)

**Contributions**

- Implemented **centres**: CRUD and search by city.
- Implemented **administration of users**: list with search, create, update, delete.
- Implemented **staff assignment** and **centre scoping**, so staff only reach their own centre.
- Implemented **blood stock** endpoints, the **analytics dashboard** endpoint and the **CSV export**.
- Configured the **WebSocket broker** and the **subscription guard**, the **after-commit event publishing**, and the **notification system**.
- Defined product priorities and validated features as PO.

**Challenges**

1. **Live events sent for changes that were then rolled back.** *Solution:* events are published only after the transaction commits, so clients never see data that doesn't exist.
2. **Keeping staff inside their own centre.** *Solution:* the server resolves the staff member's centre from their account instead of trusting the request, for the API and for WebSocket subscriptions.
3. **One analytics endpoint for two audiences.** *Solution:* the scope (one centre or all) is decided on the server from the user's role, so staff cannot widen it.

### makarkao: Authentication, security, infrastructure and frontend wiring (PO, Developer)

**Contributions**

- Built the **authentication from scratch**: register / login with a brute-force lock, JWT access and refresh tokens in secure cookies, the custom JWT filter and the `SecurityFilterChain` (default-deny, JSON 401/403), session and profile endpoints.
- Implemented **OAuth 2.0** with Google and 42: provider configuration, account linking, the profile-completion step for new users.
- Implemented **2FA**: TOTP setup with QR code and backup codes, enable, verify, disable, and the mandatory enrollment for staff and admins.
- Built the **infrastructure**: backend Dockerfile and Compose services, Caddy with HTTPS and the reverse proxy, Swagger UI, the unified API error contract.
- **Connected the frontend to the backend**: typed API layer (with a fake API used until the backend was ready, removed in the final version), the Axios client with silent refresh, the auth provider, realtime notifications over STOMP, i18n in three languages, and the wiring of the auth, 2FA, OAuth callback, profile, top bar, stock, slots and staff board pages; wrote the Terms of Service page.
- Defined product priorities and validated features as PO.

**Challenges**

1. **OAuth and a "stateless" API.** Spring needs to remember the `state` and PKCE values between the redirect to Google/42 and the callback, which creates a `JSESSIONID` even in a stateless app. *Solution:* we kept that short-lived session for the handshake only, and after the callback the app uses only its own JWT cookies; the flow always starts and ends on the same HTTPS origin behind Caddy.
2. **Session expiry and sign-out.** The API uses an expiring access token and a refresh cookie scoped to `/api/v1/auth`. Signing out clears both cookies in the current browser. Access tokens issued to other sessions expire according to their configured lifetime.
3. **Live notifications not reaching the right user.** *Solution:* the security principal is named by the user id, so `convertAndSendToUser` matches the WebSocket session opened by that user.
4. **Staff and admins without 2FA.** *Solution:* their token carries a "2FA hold": they get no roles and can only reach the auth endpoints until they enable 2FA, after which a new token is issued immediately.

---

## Project structure

```text
├── backend/                          # Spring Boot application (Java 21, Maven)
│   └── src/main/
│       ├── java/com/reddrop/reddrop/
│       │   ├── config/               # Security, CORS, WebSocket, scheduling, app properties
│       │   ├── controllers/          # REST endpoints (/api/v1/...)
│       │   ├── services/             # Business logic (auth, 2FA, booking, eligibility, analytics...)
│       │   ├── repositories/         # Spring Data JPA repositories
│       │   ├── entities/  enums/     # JPA entities and enums
│       │   ├── converters/           # Database <-> enum converters
│       │   ├── dtos/                 # Request / response records
│       │   ├── security/             # JWT, cookies, filter, OAuth handlers, attempt limiter
│       │   ├── realtime/             # STOMP event publisher and subscription guard
│       │   ├── exceptions/           # API error contract and global handler
│       │   ├── Job/                  # Scheduled "you can donate again" notifications
│       │   ├── seed/                 # Test data added on the first start
│       │   └── utils/                # After-commit helper, text search
│       └── resources/
│           ├── application.yaml
│           ├── messages*.properties  # Notification texts in en / fr / ar
│           └── db/migration/         # Flyway migrations
├── Frontend/                         # React + TypeScript + Vite application
│   └── src/
│       ├── api/                      # Axios client and typed API calls
│       ├── auth/                     # Auth provider and hooks
│       ├── pages/                    # auth, donor, staff, admin, home, legal, errors
│       ├── shared_components/        # Base components and layouts
│       ├── dialog/                   # Forms and confirmation dialogs
│       ├── hooks/                    # Data loading and the staff member's work centre
│       ├── lib/                      # Date / number formatting, validation, constants
│       ├── realtime/                 # STOMP client and topic hooks
│       ├── i18n/                     # en / fr / ar translations
│       └── routes/                   # Router and role guards
├── docker/
│   ├── docker-compose.yml            # caddy, backend, postgres
│   ├── backend/Dockerfile
│   └── caddy/                        # Dockerfile (builds the frontend) and Caddyfile
├── Makefile                          # Project commands
├── CONTRIBUTING.md                   # Git workflow and conventions
├── testing-guide.md                  # Test accounts and scenarios
└── .env.example                      # Environment template (copy to .env)
```

---

## License

A 42 Common Core project (`ft_transcendence`). Built for learning; not intended for production medical use.
