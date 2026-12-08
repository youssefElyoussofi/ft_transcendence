# RedDrop — testing guide

Use these test accounts and scenarios to explore the application without manually creating data.

## 1. Test credentials

Set `PASSWORD` in your local `.env` before starting a fresh database with `SEED_ENABLED=true`. Follow the [README setup instructions](README.md#configuration-env), then sign in with one of the emails below and the password you configured. Staff and administrators must enroll in two-factor authentication before using their work areas.

### Admin & center staff

| Email | Role | Assigned center |
| --- | --- | --- |
| `admin@reddrop.ma` | SYSTEM_ADMIN | All centers (system admin) |
| `staff.01@reddrop.ma` | CENTER_STAFF | CRTS 01 Rabat |
| `staff.02@reddrop.ma` | CENTER_STAFF | CRTS 02 Casablanca |
| `staff.03@reddrop.ma` | CENTER_STAFF | CRTS 03 Fes |
| `staff.04@reddrop.ma` | CENTER_STAFF | CRTS 04 Agadir |

### Donors

| Email | Name | Appointment center | Appointment status(es) | Seeded donations |
| --- | --- | --- | --- | ---: |
| `donor.01@reddrop.ma` | Omar 01 | Rabat | Validated (historical) | 1 |
| `donor.02@reddrop.ma` | Fatima 02 | Rabat | Validated (historical) | 1 |
| `donor.03@reddrop.ma` | Hamza 03 | Rabat | Cancelled + Validated | 1 |
| `donor.04@reddrop.ma` | Nadia 04 | Rabat | Cancelled + Pending | 0 |
| `donor.05@reddrop.ma` | Rachid 05 | Rabat | Pending | 0 |
| `donor.06@reddrop.ma` | Imane 06 | Rabat | Pending | 0 |
| `donor.07@reddrop.ma` | Karim 07 | Casablanca | Cancelled + Pending | 0 |
| `donor.08@reddrop.ma` | Sanaa 08 | Casablanca | Cancelled | 0 |
| `donor.09@reddrop.ma` | Hicham 09 | Casablanca | Cancelled | 0 |
| `donor.10@reddrop.ma` | Hassan 10 | — | No appointments | 0 |
| `donor.11@reddrop.ma` | Rania 11 | Fes | Cancelled + Pending | 0 |
| `donor.12@reddrop.ma` | Said 12 | Fes | Cancelled + Pending | 0 |
| `donor.13@reddrop.ma` | Nabil 13 | Fes | Cancelled | 0 |
| `donor.14@reddrop.ma` | Abbas 14 | Fes | Cancelled | 0 |
| `donor.15@reddrop.ma` | Achraf 15 | — | No appointments (underage test account, DOB: 2010-04-22) | 0 |

## 2. Centers & slots

All slots last **1 hour** and use the `Africa/Casablanca` timezone. Day 0 is the date the seeder runs.

| Center | Days | Slot hours | Capacity per slot | Total slots |
| --- | --- | --- | ---: | ---: |
| CRTS 01 Rabat | Day 0–4 | 08:00–12:00 | 4 | 20 |
| CRTS 02 Casablanca | Day 0–3 | 08:00–12:00 | 6 | 16 |
| CRTS 03 Fes | Day 0–2 | 08:00–12:00 / 14:00–18:00 | 8 | 24 |
| CRTS 04 Agadir | Day 0–2 | 08:00–12:00 / 14:00–18:00 | 2 | 24 |
| CRTS 01 Rabat (historical) | 3 months and 10 days before Day 0 | 08:00–12:00 | 4 | 4 |
| **Total** | | | | **88** |

### Initial blood stock

| Center | Blood type | Quantity |
| --- | --- | ---: |
| Rabat | A- | 0 |
| Casablanca | A+ | 1 |
| Fes | O- | 4 |
| Agadir | AB+ | 9 |

## 3. Appointments

| Center | Pending | Cancelled | Validated | Total |
| --- | ---: | ---: | ---: | ---: |
| Rabat (historical) | 0 | 0 | 2 | 2 |
| Rabat | 3 | 2 | 1 | 6 |
| Casablanca | 1 | 3 | 0 | 4 |
| Fes | 2 | 4 | 0 | 6 |
| Agadir | 0 | 0 | 0 | 0 |
| **Total** | **6** | **9** | **3** | **18** |

Status mapping:

- Pending: `PENDING_WAITING_FOR_DONOR`
- Cancelled: `CANCELLED_BY_DONOR`
- Validated: `COMPLETED_AND_VALIDATED`

Pending and validated appointments occupy one slot place each. Cancelled appointments do not occupy capacity. Validated donations set the donor's next eligible date to 90 days after validation.

## 4. Gamification badges

| Badge | Required donations |
| --- | ---: |
| First Drop | 1 |
| Regular Donor | 2 |
| Life Hero | 3 |
| RedDrop Champion | 5 |

Donors 01, 02 and 03 start with the **First Drop** badge. All other donors have no seeded badges.

## 5. Quick testing scenarios

| Feature | Account / center |
| --- | --- |
| Book a first appointment | Donor 10 |
| Rebook after the 90-day donation interval | Donor 01 or 02 |
| Test the 90-day donation restriction | Donor 03 |
| Cancel a pending appointment | Donor 04, 05, 06, 07, 11 or 12 (choose an upcoming appointment) |
| View cancelled appointment history | Donor 08, 09, 13 or 14 |
| Validate a pending donation | Staff 01, 02 or 03 at their assigned center (subject to validation rules) |
| Test badge display and progress | Donor 01, 02 or 03 |
| Test minimum-age eligibility | Donor 15 (while underage) |
| Test empty appointment lists and low-capacity slots | Agadir / Staff 04 |
| View system-wide data | Admin |

## 6. Seeding notes

- `SEED_ENABLED` defaults to `true`. RedDrop creates demo data when the users table is empty.
- Set `SEED_ENABLED=false` to start a fresh database without demo accounts, including the administrator.
- Changing `PASSWORD` affects newly seeded accounts. Existing accounts keep their current passwords until you change them.
- Expected initial data: 20 users (1 admin, 4 staff, 15 donors), 4 centers, 88 slots, 18 appointments and 4 badge definitions.
- Dates are relative to the first seed run; Day 0 slots may already be in the past when testing. Some completed appointments are seeded on Day 0 regardless of the current time.
- Seeded slots include weekends if they fall within the generated date range, and evening slots extend beyond the centers' displayed opening hours (`Mon-Fri 08:00-16:00`).
