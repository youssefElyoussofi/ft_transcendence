package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.notification.NotificationResponse;
import com.reddrop.reddrop.entities.SystemNotification;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.repositories.SystemNotificationRepository;
import com.reddrop.reddrop.utils.AfterCommit;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;


@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class NotificationService {
    private final SystemNotificationRepository notificationRepository;
    private final Message message;
    private final UserService userService;
    private final SimpMessagingTemplate messagingTemplate;
    private static final int BELL_PAGE_SIZE = 30;


    @Transactional
    public void notify(User user, NotificationCategory category, String messageKey, Object... args) {
        String text = message.get(messageKey, user.getPreferredLocale().getCode(), args);
        SystemNotification notification = new SystemNotification();
        notification.setUser(user);
        notification.setNotificationMessageText(text);
        notification.setNotificationCategoryType(category);

        SystemNotification saved = notificationRepository.save(notification);

        AfterCommit.run("notification", () -> {
            messagingTemplate.convertAndSendToUser(user.getId().toString(), "/queue/notifications", NotificationResponse.from(saved));
        });
    }

    @Transactional
    public void notify(UUID userId, NotificationCategory category, String messageKey, Object... args) {
        notify(userService.getEntity(userId), category, messageKey, args);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void notifyIndependently(User user, NotificationCategory category, String messageKey, Object... args) {
        notify(user, category, messageKey, args);
    }

    public boolean alreadyNotifiedCooldownEnded(UUID userId, Instant sinceLastDonation) {
        if (sinceLastDonation == null)
            return notificationRepository.existsByUserIdAndNotificationCategoryType(userId, NotificationCategory.COOLDOWN_ENDED);
        return notificationRepository.existsByUserIdAndNotificationCategoryTypeAndDateSendNotificationAfter(userId, NotificationCategory.COOLDOWN_ENDED, sinceLastDonation);
    }

    public List<NotificationResponse> listForUser(UUID userId) {
        Pageable page = PageRequest.of(0, BELL_PAGE_SIZE);
        List<SystemNotification> notifications = notificationRepository.findByUserIdOrderByDateSendNotificationDesc(userId, page);
        return notifications.stream()
                .map(NotificationResponse::from)
                .toList();
    }

    public long unreadCount(UUID userId) {
        return notificationRepository.countByUserIdAndHasUserReadThisNotificationFalse(userId);
    }

    @Transactional
    public NotificationResponse markRead(UUID notificationId, UUID userId) {
        SystemNotification notification = notificationRepository.findByIdAndUserId(notificationId, userId).orElseThrow(() -> new NotFoundException("Notification Not Found"));
        notification.setHasUserReadThisNotification(true);
        SystemNotification saved = notificationRepository.save(notification);
        return NotificationResponse.from(saved);
    }

    @Transactional
    public int markAllRead(UUID userId) {
        return notificationRepository.markAllRead(userId);
    }
}
