package com.reddrop.reddrop.services;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.dtos.appointment.AppointmentResponse;
import com.reddrop.reddrop.dtos.donation.ValidateDonationResponse;
import com.reddrop.reddrop.dtos.gamification.BadgeResponse;
import com.reddrop.reddrop.entities.Appointment;
import com.reddrop.reddrop.entities.GamificationBadge;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.realtime.RealtimeEventPublisher;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DonationValidationService {
    private final CenterService centerService;
    private final AppointmentService appointmentService;
    private final UserService userService;
    private final RedDropProperties redDropProperties;
    private final BadgeService badgeService;
    private final NotificationService notificationService;
    private final RealtimeEventPublisher realtimeEventPublisher;

    private static final DateTimeFormatter HUMAN_DATE = DateTimeFormatter
            .ofPattern("dd/MM/yyyy").withZone(ZoneId.of("Africa/Casablanca"));

    @Transactional
    public ValidateDonationResponse validate(UUID actorId, UUID appointmentId, SystemRole actorRole){
        Appointment appointment = appointmentService.lockForUpdate(appointmentId);
        centerService.requireStaffOf(actorId,actorRole,appointment.getCenter().getId());
        User donor = appointment.getUser();
        if (appointment.getAppointmentStatus() == AppointmentStatus.COMPLETED_AND_VALIDATED)
            return new ValidateDonationResponse(AppointmentResponse.from(appointment),donor.getDonationsCount(),
                    donor.getNextEligibleDate(),List.of(),true);
        if (!appointment.isPending())
            throw new ConflictException("APPOINTMENT_NOT_PENDING", "this appointment was cancelled or closed cannot be validated");
        User validator = userService.getEntity(actorId);
        Instant now = Instant.now();
        appointment.setAppointmentStatus(AppointmentStatus.COMPLETED_AND_VALIDATED);
        appointment.setValidatedByUser(validator);
        appointment.setValidatedAt(now);
        donor.setDonationsCount(donor.getDonationsCount() + 1);
        donor.setLastDonationDate(now);
        donor.setNextEligibleDate(now.plus(Duration.ofDays(redDropProperties.getCooldownDays())));
        userService.save(donor);
        List<BadgeResponse> newBadges = badgeService.awardsNewlyUnlocked(donor);
        AppointmentResponse response = AppointmentResponse.from(appointment);
        notificationService.notify(donor, NotificationCategory.DONATION_VALIDATED, "notification.DONATION_VALIDATED",
                appointment.getCenter().getCenterName(), HUMAN_DATE.format(donor.getNextEligibleDate()));
        realtimeEventPublisher.appointmentChanged(appointment.getCenter().getId(), response);
        realtimeEventPublisher.analyticsChanged(appointment.getCenter().getId());
        return new ValidateDonationResponse(AppointmentResponse.from(appointment), donor.getDonationsCount(),
                donor.getNextEligibleDate(), newBadges,false);
    }
}
