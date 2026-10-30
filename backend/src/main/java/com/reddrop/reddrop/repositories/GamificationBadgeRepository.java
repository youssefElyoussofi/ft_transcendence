package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.GamificationBadge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface GamificationBadgeRepository extends JpaRepository<UUID, GamificationBadge> {
}
