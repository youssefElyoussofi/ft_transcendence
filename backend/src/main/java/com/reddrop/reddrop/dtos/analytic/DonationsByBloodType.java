package com.reddrop.reddrop.dtos.analytic;
import com.reddrop.reddrop.enums.BloodType;

public record DonationsByBloodType(
        BloodType bloodType,
        long donations
) {
}
