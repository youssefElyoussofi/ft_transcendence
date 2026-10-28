package com.reddrop.reddrop.security;


import org.springframework.security.oauth2.core.user.OAuth2User;

public record ProviderProfile(
        String providerAccountId,
        String email,
        boolean emailVerified,
        String name
) {
    public static ProviderProfile from(String provider, OAuth2User user) {
        String providerAccountId;
        boolean emailVerified = false;
        String name = null;
        String email = asString(user.getAttribute("email"));
        if (provider.equals("google")) {
            providerAccountId = asString(user.getAttribute("sub"));
            emailVerified = isTrue(user.getAttribute("email_verified"));
            name = asString(user.getAttribute("name"));
        } else if (provider.equals("ft")) {
            providerAccountId = asString(user.getAttribute("id"));
            emailVerified = email != null;
            name = firstNonBlank(asString(user.getAttribute("usual_full_name")),
                    asString(user.getAttribute("displayname")),
                    asString(user.getAttribute("login"))
            );
        } else {
            providerAccountId = user.getName();
        }
        return new ProviderProfile(
                providerAccountId,
                email,
                emailVerified,
                name
        );
    }

    private static String asString(Object value) {
        return value == null ? null : String.valueOf(value);
    }

    private static boolean isTrue(Object value) {
        return Boolean.TRUE.equals(value) || "true".equalsIgnoreCase(String.valueOf(value));
    }

    private static String firstNonBlank(String... candidates) {
        for (String candidate : candidates) {
            if (candidate != null && !candidate.isBlank()) {
                return candidate;
            }
        }
        return null;
    }
}
