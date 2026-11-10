package com.reddrop.reddrop.security;


import com.reddrop.reddrop.config.ApiPaths;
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
    public static final String REFRESH_COOKIE_PATH = ApiPaths.V1 + "/auth";

    public ResponseCookie accessCookie(String token) {
        return cookie(redDropProperties.getCookieName(), token, "/")
                .maxAge(remainingLifetime(token))
                .build();
    }

    public ResponseCookie refreshCookie(String token) {
        return cookie(redDropProperties.getRefreshCookieName(), token, REFRESH_COOKIE_PATH)
                .maxAge(remainingLifetime(token))
                .build();
    }

    public ResponseCookie expireAccess() {
        return cookie(redDropProperties.getCookieName(), "", "/").maxAge(0).build();
    }

    public ResponseCookie expireRefresh() {
        return cookie(redDropProperties.getRefreshCookieName(), "", REFRESH_COOKIE_PATH).maxAge(0).build();
    }

    private Duration remainingLifetime(String token) {
        var expiresAt = jwtService.parse(token).getExpiration().toInstant();
        return Duration.between(Instant.now(), expiresAt);
    }

    private ResponseCookie.ResponseCookieBuilder cookie(String name, String value, String path) {
        return ResponseCookie.from(name, value)
                .httpOnly(true)
                .secure(redDropProperties.isCookieSecure())
                .path(path)
                .sameSite("Lax");
    }
}
