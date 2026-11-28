package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.GamificationBadge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface GamificationBadgeRepository extends JpaRepository<GamificationBadge,UUID> {

    List<GamificationBadge> findByRequiredDonationsLessThanEqual(int donationsCount);

    List<GamificationBadge> findByOrderByRequiredDonationsAsc();
}
