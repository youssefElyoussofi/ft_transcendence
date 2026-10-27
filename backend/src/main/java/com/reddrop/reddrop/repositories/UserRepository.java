package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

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

}
