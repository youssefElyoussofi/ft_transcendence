package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.UserBadge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface UserBadgeRepository extends JpaRepository<UserBadge,UUID> {

    boolean existsByBadge_IdAndUser_Id(UUID badgeId,UUID donorId);
}
