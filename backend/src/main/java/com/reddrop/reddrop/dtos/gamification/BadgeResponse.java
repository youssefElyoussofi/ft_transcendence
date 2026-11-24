package com.reddrop.reddrop.dtos.gamification;

import com.reddrop.reddrop.entities.GamificationBadge;

import java.time.Instant;
import java.util.UUID;

public record BadgeResponse(UUID id, String badgeDisplayName, String badgeImageWebLink, int donationsRequiredToUnlockBadge,
                            boolean unlocked, Instant unlockedAt) {

    public static BadgeResponse locked(GamificationBadge badge){
        return new BadgeResponse(badge.getId(),badge.getBadgeDisplayName(),badge.getBadgeImageWebLink(),badge.getDonationsRequiredToUnlockBadge(),
                false,null);
    }

    public static BadgeResponse unlocked(GamificationBadge badge, Instant unlockedAt){
        return new BadgeResponse(badge.getId(), badge.getBadgeDisplayName(), badge.getBadgeImageWebLink(), badge.getDonationsRequiredToUnlockBadge(),
                true,unlockedAt);
    }
}
