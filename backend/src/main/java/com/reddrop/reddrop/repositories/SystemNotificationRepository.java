package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.SystemNotification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SystemNotificationRepository extends JpaRepository<UUID, SystemNotification> {
}
