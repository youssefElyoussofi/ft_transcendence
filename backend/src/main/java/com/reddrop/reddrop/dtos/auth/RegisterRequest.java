package com.reddrop.reddrop.dtos.auth;

import com.reddrop.reddrop.enums.BloodType;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@AllArgsConstructor
@Setter
@Getter
public class RegisterRequest {

    @NotBlank
    @Email
    @Size(max=255)
    private String email;

    @NotBlank
    @Size(min = 8, max = 72, message = "must be between 8 and 72 characters")
    @Pattern(regexp = ".*[A-Za-z].*", message = "must contain a letter")
    @Pattern(regexp = ".*\\d.*", message = "must contain a digit")
    private String password;

    @NotBlank
    @Size(min = 2, max = 120)
    private String name;

    @NotNull
    @Past
    private LocalDate dateOfBirth;

    @NotBlank
    @Size(min = 2, max = 120)
    private String city;

    private BloodType bloodType;

    @Pattern(regexp = "^$|^[+0-9 ()-]{8,20}$", message = "is not a valid phone number")
    private String phoneNumber;

    @Pattern(regexp = "en|fr|ar", message = "must be one of en, fr, ar")
    private String preferredLocale;
}