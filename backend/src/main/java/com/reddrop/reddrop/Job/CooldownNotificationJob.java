package com.reddrop.reddrop.Job;

import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.services.NotificationService;
import com.reddrop.reddrop.services.UserService;
import lombok.AllArgsConstructor;
import lombok.extern.log4j.Log4j2;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;

@Component
@AllArgsConstructor
@Log4j2
public class CooldownNotificationJob {
    private final UserService userService;
    private final NotificationService notificationService;

    @Scheduled(fixedDelayString = "${reddrop.cooldown-job.fixed-delay-ms:3600000}")
    public void notifyDonorsWhoseCooldownEnded() {
        Instant now = Instant.now();
        List<User> users = userService.findDonorsWhoseCooldownEnded(now);
        long notified = 0;
        for (User u : users) {
            try {
                if (!notificationService.alreadyNotifiedCooldownEnded(u.getId(), u.getLastDonationDate())) {
                    notificationService.notifyIndependently(u, NotificationCategory.COOLDOWN_ENDED, "notification.COOLDOWN_ENDED", u.getName());
                    notified++;
                }

            } catch (RuntimeException e) {
                log.warn("Failed to notify donor {}: {}", u.getId(), e.getMessage());
            }
        }
        log.info("Cooldown job completed: {} eligible donors, {} newly notified.", users.size(), notified);
    }
}
