package com.reddrop.reddrop.dtos.auth;

import com.reddrop.reddrop.enums.BloodType;
import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record RegisterRequest(
        @NotBlank
        @Email
        @Size(max = 255)
        String email,

        @NotBlank
        @Size(min = 8, max = 72, message = "must be between 8 and 72 characters")
        @Pattern(regexp = ".*[A-Za-z].*", message = "must contain a letter")
        @Pattern(regexp = ".*\\d.*", message = "must contain a digit")
        String password,

        @NotBlank
        @Size(min = 2, max = 120)
        String name,

        @NotNull
        @Past
        LocalDate dateOfBirth,

        @NotBlank
        @Size(min = 2, max = 120)
        String city,

        BloodType bloodType,

        @Pattern(regexp = "^$|^[+0-9 ()-]{8,20}$", message = "is not a valid phone number")
        String phoneNumber,

        @Pattern(regexp = "en|fr|ar", message = "must be one of en, fr, ar")
        String preferredLocale
) {
}
