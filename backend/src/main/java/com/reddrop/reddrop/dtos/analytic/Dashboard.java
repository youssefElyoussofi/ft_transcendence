package com.reddrop.reddrop.dtos.analytic;

import java.util.List;

public record Dashboard(
        Summary summary,
        List<MonthlyDonations> donationsPerMonth,
        List<DonationsByBloodType> donationsByBloodType,
        AppointmentBreakdown appointmentBreakdown,
        List<StockLevel> stockLevels
) {
}
