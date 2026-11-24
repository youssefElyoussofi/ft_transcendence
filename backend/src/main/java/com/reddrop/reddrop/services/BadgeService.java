package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.gamification.BadgeResponse;
import com.reddrop.reddrop.entities.GamificationBadge;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.entities.UserBadge;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.repositories.GamificationBadgeRepository;
import com.reddrop.reddrop.repositories.UserBadgeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BadgeService {
    private final GamificationBadgeRepository gamificationBadgeRepository;
    private final UserBadgeRepository userBadgeRepository;
    private final NotificationService notificationService;

    @Transactional
    public List<BadgeResponse> awardsNewlyUnlocked(User donor){
        List<GamificationBadge> unlockedBadges = gamificationBadgeRepository.
                findByDonationsRequiredToUnlockBadgeLessThanEqual(donor.getDonationsCount());
        List<BadgeResponse> awardsBadges = new ArrayList<>();
        Instant now = Instant.now();
        for (GamificationBadge badge : unlockedBadges){
            if (userBadgeRepository.existsByBadge_IdAndUser_Id(badge.getId(),donor.getId()))
                continue;
            UserBadge unlocked = new UserBadge();
            unlocked.setBadge(badge);
            unlocked.setUser(donor);
            unlocked.setUnlockedAt(now);
            userBadgeRepository.save(unlocked);
            notificationService.notify(donor, NotificationCategory.BADGE_UNLOCKED,
                    "notification.BADGE_UNLOCKED", badge.getBadgeDisplayName());
            awardsBadges.add(BadgeResponse.unlocked(badge,unlocked.getUnlockedAt()));
        }
        return awardsBadges;
    }
}
