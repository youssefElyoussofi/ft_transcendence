package com.reddrop.reddrop.dtos.user;

import com.reddrop.reddrop.enums.BloodType;
import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record UpdateProfileRequest(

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
