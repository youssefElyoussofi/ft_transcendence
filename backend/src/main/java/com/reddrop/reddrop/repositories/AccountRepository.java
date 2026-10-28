package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Account;
import com.reddrop.reddrop.enums.AuthProvider;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface AccountRepository extends JpaRepository<Account, UUID> {
    Optional<Account> findByProviderAndProviderAccountId(AuthProvider provider, String providerAccountId);
}
