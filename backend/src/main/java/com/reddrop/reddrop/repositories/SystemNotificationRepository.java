package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.SystemNotification;
import com.reddrop.reddrop.enums.NotificationCategory;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface SystemNotificationRepository extends JpaRepository<SystemNotification,UUID> {
    boolean existsByUserIdAndNotificationCategoryType(UUID userId, NotificationCategory category);
    boolean existsByUserIdAndNotificationCategoryTypeAndDateSendNotificationAfter(UUID userId, NotificationCategory category, Instant sinceLastDonation);
    List<SystemNotification> findByUserIdOrderByDateSendNotificationDesc(UUID userId, Pageable page);
    long countByUserIdAndHasUserReadThisNotificationFalse(UUID userId);
    @Modifying
    @Query("UPDATE SystemNotification n SET n.hasUserReadThisNotification = true WHERE n.user.id = :userId AND n.hasUserReadThisNotification = false")
    int markAllRead(@Param("userId") UUID userId);

    Optional<SystemNotification> findByIdAndUserId(UUID id, UUID userId);

}
