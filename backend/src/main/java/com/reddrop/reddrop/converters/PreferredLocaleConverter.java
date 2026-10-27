package com.reddrop.reddrop.converters;

import com.reddrop.reddrop.enums.PreferredLocale;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/** Stores PreferredLocale as its lowercase code ("en", "fr", "ar"). */
@Converter
public class PreferredLocaleConverter implements AttributeConverter<PreferredLocale, String> {

    @Override
    public String convertToDatabaseColumn(PreferredLocale locale) {
        return locale == null ? null : locale.getCode();
    }

    @Override
    public PreferredLocale convertToEntityAttribute(String code) {
        return code == null ? null : PreferredLocale.fromCode(code);
    }
}
