package com.reddrop.reddrop.dtos.user;

import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.SystemRole;
import jakarta.validation.constraints.*;

import java.time.LocalDate;
import java.util.UUID;

public record AdminCreateUserRequest(
        @NotBlank
        @Email
        @Size(max = 255) String email,

        @NotBlank
        @Size(min = 8, max = 72) String password,

        @NotBlank
        @Size(min = 2, max = 120) String name,

        @NotNull
        @Past LocalDate dateOfBirth,

        @NotBlank
        @Size(min = 2, max = 120) String city,

        BloodType bloodType,

        @Pattern(regexp = "^$|^\\+?[0-9]{8,20}$", message = "is not a valid phone number") String phoneNumber,

        @Pattern(regexp = "^$|en|fr|ar", message = "must be one of en, fr, ar") String preferredLocale,

        @NotNull
        SystemRole role,

        UUID centerId
) {
}
