package com.reddrop.reddrop.dtos.analytic;

public record AppointmentBreakdown(
        long booked,
        long completed,
        long stillPending,
        long cancelled,
        long noShow
) {
}
