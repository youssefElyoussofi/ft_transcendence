package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.notification.NotificationResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.NotificationService;
import lombok.AllArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1 + "/notifications")
@AllArgsConstructor
public class NotificationController {
    private final NotificationService notificationService;

    @GetMapping
    public List<NotificationResponse> getMyNotifications(@AuthenticationPrincipal AuthenticatedUser me) {
        return notificationService.listForUser(me.getId());
    }

    @GetMapping("/unread-count")
    public Map<String, Long> getUnreadNotificationCount(@AuthenticationPrincipal AuthenticatedUser me) {
        return Map.of("count", notificationService.unreadCount(me.getId()));
    }

    @PostMapping("/{id}/read")
    public NotificationResponse markNotificationAsRead(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID id) {
        return notificationService.markRead(id, me.getId());
    }

    @PostMapping("/read-all")
    public Map<String, Integer> markAllNotificationsAsRead(@AuthenticationPrincipal AuthenticatedUser me) {
        return Map.of("updated", notificationService.markAllRead(me.getId()));
    }
}
