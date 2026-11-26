package com.reddrop.reddrop.services;

import com.reddrop.reddrop.entities.SystemNotification;
import com.reddrop.reddrop.entities.User;
import lombok.AllArgsConstructor;
import org.springframework.context.MessageSource;
import org.springframework.stereotype.Component;

import java.util.Locale;

@Component
@AllArgsConstructor
public class Message {
    private final MessageSource messageSource;

    public static Locale toLocale(String localeTag) {
        if (localeTag == null || localeTag.isBlank())
            return Locale.FRENCH;
        return Locale.forLanguageTag(localeTag);
    }

    public String get(String key, String localeTag, Object ...args) {
        return messageSource.getMessage(key, args, key, toLocale(localeTag));
    }
}
