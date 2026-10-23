package com.ft_transcendence.backend.entities;

import java.time.Instant;
import java.util.UUID;

import com.ft_transcendence.backend.enums.NotificationCategory;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Setter
@Getter
@Entity
@Table(name = "system_notifications")
public class SystemNotification {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "notification_message_text", columnDefinition = "TEXT")
    private String notificationMessageText;

    @Enumerated(EnumType.STRING)
    @Column(name = "notification_category_type")
    private NotificationCategory notificationCategoryType;

    @Column(name = "has_user_read_this_notification")
    private boolean hasUserReadThisNotification = false;

    @CreationTimestamp
    @Column(name = "date_send_notification", updatable = false)
    private Instant dateSendNotification;
}