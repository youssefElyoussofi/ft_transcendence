package com.reddrop.reddrop.security;

import com.reddrop.reddrop.enums.SystemRole;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.security.core.AuthenticatedPrincipal;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import java.util.List;
import java.util.UUID;

@Getter
public class AuthenticatedUser implements AuthenticatedPrincipal  {
    final private UUID id;
    final private String email;
    final private SystemRole role;
    final private int tokenVersion;
    final private List<GrantedAuthority> authorities;
    private final boolean twoFactorEnrollmentRequired;

    public AuthenticatedUser(UUID id, String email, SystemRole role, int tokenVersion, boolean twoFactorEnrollmentRequired) {
        this.id = id;
        this.email = email;
        this.role = role;
        this.tokenVersion = tokenVersion;
//        this.authorities = twoFactorEnrollmentRequired
//                ? List.of()
//                : List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
        this.authorities = List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
        this.twoFactorEnrollmentRequired = twoFactorEnrollmentRequired;
    }

    @Override
    public String getName() {
        return id.toString();
    }

}
