package com.reddrop.reddrop.dtos.center;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record AssignStaffRequest(
        @NotNull
        UUID userId
) {
}
