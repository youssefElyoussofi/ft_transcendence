package com.reddrop.reddrop.dtos.analytic;

public record Summary(
        long totalDonations,
        long totalDonors,
        long centers,
        long upcomingAppointments,
        double noShowRatePercent
) {
}
