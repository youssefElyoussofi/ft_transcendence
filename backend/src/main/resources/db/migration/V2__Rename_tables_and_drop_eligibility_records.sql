DROP TABLE IF EXISTS eligibility_records;

ALTER TABLE appointment_slots RENAME TO slots;

ALTER TABLE donation_appointments RENAME TO appointments;