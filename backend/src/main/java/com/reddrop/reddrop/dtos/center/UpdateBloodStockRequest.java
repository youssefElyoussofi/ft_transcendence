package com.reddrop.reddrop.dtos.center;

import com.reddrop.reddrop.enums.BloodType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record UpdateBloodStockRequest(
        @NotNull
        BloodType bloodType,

        @NotNull
        @Min(value = 0, message = "cannot be negative")
        Integer quantity
) {
}
