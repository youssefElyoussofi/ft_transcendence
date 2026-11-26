package com.reddrop.reddrop.dtos.notification;

import com.reddrop.reddrop.entities.SystemNotification;
import com.reddrop.reddrop.enums.NotificationCategory;

import java.time.Instant;
import java.util.UUID;

public record NotificationResponse (
        UUID id,
        String message,
        NotificationCategory category,
        boolean read,
        Instant sentAt
){
    public static NotificationResponse from(SystemNotification notification) {
        return new NotificationResponse(notification.getId(),
                notification.getNotificationMessageText(),
                notification.getNotificationCategoryType(),
                notification.isHasUserReadThisNotification(),
                notification.getDateSendNotification());
    }
}
