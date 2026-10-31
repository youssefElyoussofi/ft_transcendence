package com.reddrop.reddrop.dtos.center;

import com.reddrop.reddrop.entities.BloodStock;
import com.reddrop.reddrop.enums.BloodType;

import java.time.Instant;
import java.util.UUID;

public record BloodStockResponse(
        UUID id,
        UUID centerId,
        BloodType bloodType,
        int quantity,
        Instant lastUpdated
) {
    public static BloodStockResponse from(BloodStock bloodStock) {
        return new BloodStockResponse(
                bloodStock.getId(),
                bloodStock.getCenter().getId(),
                bloodStock.getBloodType(),
                bloodStock.getQuantity(),
                bloodStock.getLastUpdated()
        );
    }
}
