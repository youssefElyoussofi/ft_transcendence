package com.reddrop.reddrop.converters;

import com.reddrop.reddrop.enums.AuthProvider;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

/** Stores AuthProvider as its lowercase code ("google", "ft"). */
@Converter
public class AuthProviderConverter implements AttributeConverter<AuthProvider, String> {

    @Override
    public String convertToDatabaseColumn(AuthProvider provider) {
        return provider == null ? null : provider.getCode();
    }

    @Override
    public AuthProvider convertToEntityAttribute(String code) {
        return code == null ? null : AuthProvider.fromCode(code);
    }
}
