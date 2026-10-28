package com.reddrop.reddrop.services;

import com.reddrop.reddrop.entities.Account;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.AuthProvider;
import com.reddrop.reddrop.repositories.AccountRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@AllArgsConstructor
public class AccountService {
    private final AccountRepository accountRepository;


    public Optional<Account> findByProvider(AuthProvider provider, String providerAccountId) {
        return accountRepository.findByProviderAndProviderAccountId(provider, providerAccountId);
    }

    public Account create(User user, AuthProvider provider, String providerAccountId) {
        var account = new Account();
        account.setUser(user);
        account.setProvider(provider);
        account.setProviderAccountId(providerAccountId);
        return accountRepository.save(account);
    }
}