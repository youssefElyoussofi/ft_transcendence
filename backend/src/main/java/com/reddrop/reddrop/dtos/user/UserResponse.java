package com.reddrop.reddrop.dtos.user;

import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.SystemRole;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record UserResponse(
        UUID id,
        String email,
        String name,
        BloodType bloodType,
        LocalDate dateOfBirth,
        String city,
        SystemRole role,
        String phoneNumber,
        boolean twoFactorEnabled,
        boolean hasPassword,
        String preferredLocale,
        Instant lastDonationDate,
        int donationsCount,
        Instant nextEligibleDate,
        boolean eligibleNow,
        Instant createdAt
) {

    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getEmail(),
                user.getName(),
                user.getBloodType(),
                user.getDateOfBirth(),
                user.getCity(),
                user.getRole(),
                user.getPhoneNumber(),
                user.isTwoFactorEnabled(),
                user.getPassword() != null,
                user.getPreferredLocale().getCode(),
                user.getLastDonationDate(),
                user.getDonationsCount(),
                user.getNextEligibleDate(),
                user.isEligibleOnCooldown(Instant.now()),
                user.getCreatedAt());
    }
}
