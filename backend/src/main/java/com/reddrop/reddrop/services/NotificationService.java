package com.reddrop.reddrop.services;

import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.NotificationCategory;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class NotificationService {
    
    public void notify(User user, NotificationCategory notificationCategory, String message, String centerName) {

    }

    public void notify(UUID userId, NotificationCategory category, String messageKey, Object... args) {

    }
}
