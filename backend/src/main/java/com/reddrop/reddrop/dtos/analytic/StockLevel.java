package com.reddrop.reddrop.dtos.analytic;

import com.reddrop.reddrop.enums.BloodType;

import java.util.UUID;

public record StockLevel(
        UUID centerId,
        String centerName,
        BloodType bloodType,
        int quantity
) {
}
