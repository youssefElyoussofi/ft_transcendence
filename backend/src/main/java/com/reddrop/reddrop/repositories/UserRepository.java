package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.SystemRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {

    boolean existsByEmailIgnoreCase(String email);
    Optional<User> findByEmailIgnoreCase(String email);

    @Query("""
        select new com.reddrop.reddrop.repositories.UserSessionState(u.role, u.tokenVersion, u.twoFactorEnabled)
        from User u
        where u.id = :userId
    """)
    Optional<UserSessionState> findSessionState(@Param("userId") UUID userId);

    @Query("SELECT u FROM User u WHERE u.nextEligibleDate IS NOT NULL AND u.nextEligibleDate <= :now AND u.role = com.reddrop.reddrop.enums.SystemRole.DONOR_USER")
    List<User> findDonorsWhoseCooldownEnded(@Param("now") Instant now);

    List<User> findAllByOrderByCreatedAtDesc();

    long countByRole(SystemRole role);
}
