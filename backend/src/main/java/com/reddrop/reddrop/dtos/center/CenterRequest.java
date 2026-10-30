package com.reddrop.reddrop.dtos.center;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CenterRequest(
        @NotBlank
        @Size(min = 2, max = 160)
        String centerName,

        @NotBlank
        @Size(min = 2, max = 120)
        String centerCityLocation,

        @NotBlank
        @Size(min = 4, max = 255)
        String physicalAddress,

        @Pattern(regexp = "^$|^\\+?[0-9]{8,20}$", message = "is not a valid phone number")
        String phoneNumber,

        @Size(max = 500)
        String openingHours
) {
}
