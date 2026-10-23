-- TABLES
CREATE TABLE users
(
    id                 UUID PRIMARY KEY          DEFAULT gen_random_uuid(),
    email              VARCHAR(255)     NOT NULL UNIQUE,
    password           VARCHAR(75),
    name               VARCHAR(125)     NOT NULL,
    blood_type         VARCHAR(6) CHECK (blood_type IN
                                         ('A_POS', 'A_NEG', 'B_POS', 'B_NEG', 'AB_POS', 'AB_NEG', 'O_POS', 'O_NEG')),
    date_of_birth      DATE             NOT NULL,
    city               VARCHAR(125)     NOT NULL,
    role               VARCHAR(20)      NOT NULL DEFAULT 'DONOR_USER'
        CHECK (role IN ('DONOR_USER', 'CENTER_STAFF', 'SYSTEM_ADMIN')),
    phone_number       VARCHAR(20),
    two_factor_enabled BOOLEAN          NOT NULL DEFAULT FALSE,
    two_factor_secret  VARCHAR(100),
    backup_codes       TEXT,
    preferred_locale    VARCHAR(5)   NOT NULL DEFAULT 'fr' CHECK (preferred_locale IN ('en','fr','ar')),
    last_donation_date TIMESTAMPTZ,
    donations_count    INTEGER          NOT NULL DEFAULT 0,
    next_eligible_date TIMESTAMPTZ,
    token_version      INTEGER NOT NULL DEFAULT 0,
    created_at         TIMESTAMPTZ      NOT NULL DEFAULT now(),
    updated_at         TIMESTAMPTZ      NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX uq_users_email_upper ON users (upper(email));
CREATE INDEX idx_users_next_eligible ON users (next_eligible_date) WHERE next_eligible_date IS NOT NULL;

CREATE TABLE accounts
(
    id                  UUID PRIMARY KEY       DEFAULT gen_random_uuid(),
    user_id             UUID          NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    provider            VARCHAR(30)   NOT NULL CHECK (provider IN ('google', 'ft')),
    provider_account_id VARCHAR(200)  NOT NULL,
    type                VARCHAR(30)   NOT NULL DEFAULT 'oauth',
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT now(),
    CONSTRAINT uq_accounts_provider UNIQUE (provider, provider_account_id)
);
CREATE INDEX idx_accounts_user ON accounts (user_id);

CREATE TABLE transfusion_centers
(
    id                   UUID PRIMARY KEY      DEFAULT gen_random_uuid(),
    center_name          VARCHAR(255) NOT NULL,
    center_city_location VARCHAR(125) NOT NULL,
    physical_address     VARCHAR(255) NOT NULL,
    phone_number         VARCHAR(20),
    opening_hours        TEXT,
    created_at           TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at           TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE center_staff
(
    id          UUID PRIMARY KEY     DEFAULT gen_random_uuid(),
    user_id     UUID        NOT NULL UNIQUE REFERENCES users (id) ON DELETE CASCADE,
    center_id   UUID        NOT NULL REFERENCES transfusion_centers (id) ON DELETE CASCADE,
    assigned_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_center_staff_center ON center_staff (center_id);

CREATE TABLE blood_stock
(
    id           UUID PRIMARY KEY     DEFAULT gen_random_uuid(),
    center_id    UUID        NOT NULL REFERENCES transfusion_centers (id) ON DELETE CASCADE,
    blood_type   VARCHAR(6)  NOT NULL CHECK (blood_type IN
                                             ('A_POS', 'A_NEG', 'B_POS', 'B_NEG', 'AB_POS', 'AB_NEG', 'O_POS', 'O_NEG')),
    quantity     INTEGER     NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    last_updated TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_stock_center_type UNIQUE (center_id, blood_type)
);

CREATE TABLE appointment_slots
(
    id           UUID PRIMARY KEY     DEFAULT gen_random_uuid(),
    center_id    UUID        NOT NULL REFERENCES transfusion_centers (id) ON DELETE CASCADE,
    starts_at    TIMESTAMPTZ NOT NULL,
    ends_at      TIMESTAMPTZ NOT NULL,
    capacity     INTEGER     NOT NULL CHECK (capacity > 0),
    booked_count INTEGER     NOT NULL DEFAULT 0 CHECK (booked_count >= 0),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_slot_center_start UNIQUE (center_id, starts_at),
    CONSTRAINT ck_slot_time  CHECK (ends_at > starts_at),
    CONSTRAINT ck_slot_capacity CHECK (booked_count <= capacity),
    -- target of fk_appointment_slot_center: lets an appointment reference (slot, center) together
    CONSTRAINT uq_slot_id_center UNIQUE (id, center_id)
);

CREATE TABLE donation_appointments
(
    id                      UUID PRIMARY KEY            DEFAULT gen_random_uuid(),
    user_id                 UUID               NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    center_id               UUID               NOT NULL REFERENCES transfusion_centers (id) ON DELETE RESTRICT,
    slot_id                 UUID               NOT NULL REFERENCES appointment_slots (id) ON DELETE RESTRICT,
    scheduled_date_and_time TIMESTAMPTZ        NOT NULL,
    current_donation_status VARCHAR(30)        NOT NULL DEFAULT 'PENDING_WAITING_FOR_DONOR'
        CHECK (current_donation_status IN ('PENDING_WAITING_FOR_DONOR', 'COMPLETED_AND_VALIDATED',
                                           'CANCELLED_BY_DONOR', 'DONOR_DID_NOT_SHOW_UP')),
    validated_by_user_id    UUID               REFERENCES users (id) ON DELETE SET NULL,
    validated_at            TIMESTAMPTZ,
    created_at              TIMESTAMPTZ        NOT NULL DEFAULT now(),
    CONSTRAINT uq_appointment_user_slot UNIQUE (user_id, slot_id),
    -- an appointment's center must be the center of its slot
    CONSTRAINT fk_appointment_slot_center
        FOREIGN KEY (slot_id, center_id) REFERENCES appointment_slots (id, center_id)
);
-- a donor may hold only ONE pending appointment at a time
CREATE UNIQUE INDEX uq_one_pending_appointment_per_user
    ON donation_appointments (user_id)
    WHERE current_donation_status = 'PENDING_WAITING_FOR_DONOR';
CREATE INDEX idx_appointments_center_date ON donation_appointments (center_id, scheduled_date_and_time);
CREATE INDEX idx_appointments_slot ON donation_appointments (slot_id);

CREATE TABLE eligibility_records
(
    id             UUID PRIMARY KEY     DEFAULT gen_random_uuid(),
    appointment_id UUID        NOT NULL UNIQUE REFERENCES donation_appointments (id) ON DELETE CASCADE,
    is_eligible    BOOLEAN     NOT NULL,
    reason         TEXT,
    answers        JSONB       NOT NULL,
    checked_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE system_notifications
(
    id                              UUID PRIMARY KEY               DEFAULT gen_random_uuid(),
    user_id                         UUID                  NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    notification_message_text       TEXT                  NOT NULL,
    notification_category_type      VARCHAR(40)           NOT NULL
        CHECK (notification_category_type IN ('APPOINTMENT_BOOKED', 'APPOINTMENT_CANCELLED', 'APPOINTMENT_NO_SHOW',
                                              'DONATION_VALIDATED', 'COOLDOWN_ENDED', 'BADGE_UNLOCKED',
                                              'STAFF_ASSIGNED', 'CENTER_UPDATED')),
    has_user_read_this_notification BOOLEAN               NOT NULL DEFAULT FALSE,
    date_send_notification          TIMESTAMPTZ           NOT NULL DEFAULT now()
);
CREATE INDEX idx_notifications_user_category ON system_notifications (user_id, notification_category_type, date_send_notification);

CREATE TABLE gamification_badges
(
    id                                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    badge_display_name                 VARCHAR(255) NOT NULL UNIQUE,
    badge_image_web_link               VARCHAR(255) NOT NULL,
    donations_required_to_unlock_badge INTEGER      NOT NULL CHECK (donations_required_to_unlock_badge > 0)
);

CREATE TABLE user_badges
(
    id          UUID PRIMARY KEY     DEFAULT gen_random_uuid(),
    user_id     UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    badge_id    UUID        NOT NULL REFERENCES gamification_badges (id) ON DELETE CASCADE,
    unlocked_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_user_badge UNIQUE (user_id, badge_id)
);