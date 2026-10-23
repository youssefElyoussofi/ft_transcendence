package com.ft_transcendence.backend.enums;

import com.fasterxml.jackson.annotation.JsonValue;

/**
 * Language the user reads the app in. Each constant carries its lowercase
 * language tag, which is the value stored in users.preferred_locale, sent and
 * received by the API, and understood by Locale.forLanguageTag() and the frontend.
 */
public enum PreferredLocale {
    EN("en"), FR("fr"), AR("ar");

    private final String code;

    PreferredLocale(String code) {
        this.code = code;
    }

    @JsonValue
    public String getCode() {
        return code;
    }

    public static PreferredLocale fromCode(String code) {
        for (PreferredLocale locale : values()) {
            if (locale.code.equals(code)) {
                return locale;
            }
        }
        throw new IllegalArgumentException("Unknown locale: " + code);
    }
}
