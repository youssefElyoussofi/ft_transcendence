package com.reddrop.reddrop.dtos.center;

import com.reddrop.reddrop.entities.CenterStaff;

import java.time.Instant;
import java.util.UUID;

public record CenterStaffResponse(
        UUID userId,
        String name,
        String email,
        UUID centerId,
        String centerName,
        Instant assignedAt
) {
    public static CenterStaffResponse from(CenterStaff centerStaff) {
        return new CenterStaffResponse(
                centerStaff.getUser().getId(),
                centerStaff.getUser().getName(),
                centerStaff.getUser().getEmail(),
                centerStaff.getCenter().getId(),
                centerStaff.getCenter().getCenterName(),
                centerStaff.getAssignedAt()
        );
    }
}
