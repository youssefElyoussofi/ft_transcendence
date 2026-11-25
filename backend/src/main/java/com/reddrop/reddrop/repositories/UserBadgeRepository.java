package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.dtos.gamification.BadgeResponse;
import com.reddrop.reddrop.entities.UserBadge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface UserBadgeRepository extends JpaRepository<UserBadge,UUID> {

    boolean existsByBadge_IdAndUser_Id(UUID badgeId,UUID donorId);
    List<UserBadge> findAllByUser_Id(UUID donorId);
}
