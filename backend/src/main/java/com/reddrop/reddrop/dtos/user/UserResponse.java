package com.reddrop.reddrop.dtos.user;

import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.SystemRole;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;


@Setter
@Getter
@AllArgsConstructor
public class UserResponse {

    private UUID id;
    private String email;
    private String name;
    private BloodType bloodType;
    private LocalDate dateOfBirth;
    private String city;
    private SystemRole role;
    private String phoneNumber;
    private boolean twoFactorEnabled;
    private boolean hasPassword;
    private String preferredLocale;
    private Instant lastDonationDate;
    private int donationsCount;
    private Instant nextEligibleDate;
    private boolean eligibleNow;
    private Instant createdAt;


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
