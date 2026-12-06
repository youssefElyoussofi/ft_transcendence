ALTER TABLE appointments DROP CONSTRAINT uq_appointment_user_slot;

CREATE UNIQUE INDEX uq_appointment_user_slot
ON appointments (user_id, slot_id)
WHERE current_donation_status != 'CANCELLED_BY_DONOR';
