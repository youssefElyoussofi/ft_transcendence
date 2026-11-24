package com.reddrop.reddrop.dtos.donation;

import com.reddrop.reddrop.dtos.appointment.AppointmentResponse;
import com.reddrop.reddrop.dtos.gamification.BadgeResponse;

import java.time.Instant;
import java.util.List;

public record ValidateDonationResponse(AppointmentResponse appointment, int donorDonationsCount, Instant donorNextEligibleDate,
                                       List<BadgeResponse> newlyUnlockedBadges,boolean alreadyValidated) {
}
