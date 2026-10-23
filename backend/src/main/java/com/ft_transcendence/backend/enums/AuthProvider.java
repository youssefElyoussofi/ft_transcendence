package com.ft_transcendence.backend.enums;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * External identity provider an account signs in with. Each constant carries the
 * Spring Security OAuth2 registration id ("google", "ft"), which is also the value
 * stored in accounts.provider, so the callback can use fromCode(registrationId).
 */
public enum AuthProvider {
    GOOGLE("google"), FT("ft");

    private final String code;

    AuthProvider(String code) {
        this.code = code;
    }

    @JsonValue
    public String getCode() {
        return code;
    }

    public static AuthProvider fromCode(String code) {
        for (AuthProvider provider : values()) {
            if (provider.code.equals(code)) {
                return provider;
            }
        }
        throw new IllegalArgumentException("Unknown auth provider: " + code);
    }
}
