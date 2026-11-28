ALTER TABLE gamification_badges
    RENAME COLUMN badge_display_name TO display_name;

ALTER TABLE gamification_badges
    RENAME COLUMN badge_image_web_link TO image_key;

ALTER TABLE gamification_badges
    RENAME COLUMN donations_required_to_unlock_badge TO required_donations;