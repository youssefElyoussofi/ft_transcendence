package com.reddrop.reddrop.dtos.gamification;

import com.reddrop.reddrop.entities.GamificationBadge;

import java.time.Instant;
import java.util.UUID;

public record BadgeResponse(UUID id, String badgeDisplayName, String badgeImageKey, int donationsRequiredToUnlockBadge,
                            boolean unlocked, Instant unlockedAt) {

    public static BadgeResponse locked(GamificationBadge badge){
        return new BadgeResponse(badge.getId(),badge.getDisplayName(),badge.getImageKey(),badge.getRequiredDonations(),
                false,null);
    }

    public static BadgeResponse unlocked(GamificationBadge badge, Instant unlockedAt){
        return new BadgeResponse(badge.getId(), badge.getDisplayName(), badge.getImageKey(), badge.getRequiredDonations(),
                true,unlockedAt);
    }
}
