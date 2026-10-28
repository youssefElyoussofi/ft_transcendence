package com.reddrop.reddrop.dtos.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record TwoFactorVerifyRequest(
        @NotBlank
        String challengeToken,

        @NotBlank
        @Pattern(regexp = "^[0-9]{6}$|^[A-Za-z0-9]{8}$", message = "must be a 6-digit code or an 8-character backup code")
        String code
) {
}
