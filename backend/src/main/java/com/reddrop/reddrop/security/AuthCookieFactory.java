package com.reddrop.reddrop.security;


import com.reddrop.reddrop.config.RedDropProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;

@Component
@RequiredArgsConstructor
public class AuthCookieFactory {
    private final JwtService jwtService;
    private final RedDropProperties redDropProperties;

    public ResponseCookie create(String token) {
        var expiresAt = jwtService
                .parse(token)
                .getExpiration()
                .toInstant();

        var remaining = Duration.between(Instant.now(), expiresAt);

        return baseCookie(token)
                .maxAge(remaining)
                .build();
    }

    public ResponseCookie expire() {
        return baseCookie("")
                .maxAge(0)
                .build();
    }

    private ResponseCookie.ResponseCookieBuilder baseCookie(String value) {
        return ResponseCookie.from(redDropProperties.getCookieName(), value)
                .httpOnly(true)
                .secure(redDropProperties.isCookieSecure())
                .path("/")
                .sameSite("Lax");
    }
}
