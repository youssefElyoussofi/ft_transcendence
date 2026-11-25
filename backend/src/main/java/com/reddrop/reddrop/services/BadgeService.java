package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.gamification.BadgeProgressResponse;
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
import java.util.*;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BadgeService {
    private final GamificationBadgeRepository gamificationBadgeRepository;
    private final UserBadgeRepository userBadgeRepository;
    private final NotificationService notificationService;
    private final UserService userService;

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

    public BadgeProgressResponse progressFor(UUID donorId){
        User donor = userService.getEntity(donorId);
        List<UserBadge> userBadges = userBadgeRepository.findByUser_Id(donorId);
        Map<UUID,Instant> unlockedAtBadges = new HashMap<>(userBadges.size());
        for (UserBadge userbadge : userBadges){
            unlockedAtBadges.put(userbadge.getBadge().getId(),userbadge.getUnlockedAt());
        }
        List<GamificationBadge> allBadges = gamificationBadgeRepository.findByOrderByDonationsRequiredToUnlockBadgeAsc();
        List<BadgeResponse> responseList = new ArrayList<>();
        for (GamificationBadge badge : allBadges){
            Instant date = unlockedAtBadges.get(badge.getId());
            if (date != null)
                responseList.add(BadgeResponse.unlocked(badge,date));
            else
                responseList.add(BadgeResponse.locked(badge));
        }
        int currDonations = donor.getDonationsCount();
        GamificationBadge nextBadge = null;
        for (GamificationBadge badge : allBadges){
            if (badge.getDonationsRequiredToUnlockBadge() > currDonations){
                nextBadge = badge;
                break;
            }
        }
        if (nextBadge == null)
            return new BadgeProgressResponse(currDonations,responseList,null,0,100);
        int required = nextBadge.getDonationsRequiredToUnlockBadge();
        int donationsToNext = required - currDonations;
        int percent = 0;
        if (currDonations > 0)
            percent = (currDonations * 100) / required;
        return new BadgeProgressResponse(currDonations, responseList,BadgeResponse.locked(nextBadge),donationsToNext,percent);
    }
}
