package com.reddrop.reddrop.dtos.slot;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;

public record CreateSlotRequest(@NotNull @Future Instant createdAt,@NotNull Instant endsAt, @NotNull @Min(1) @Max(100) int capacity) {
}
