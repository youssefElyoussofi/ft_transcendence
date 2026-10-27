package com.reddrop.reddrop.dtos.auth;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public class SetPasswordRequest {
    private String currentPassword;

    @NotBlank
    @Size(min = 8, max = 72, message = "must be between 8 and 72 characters")
    @Pattern(regexp = ".*[A-Za-z].*", message = "must contain a letter")
    @Pattern(regexp = ".*\\d.*", message = "must contain a digit")
    private String newPassword;
}
