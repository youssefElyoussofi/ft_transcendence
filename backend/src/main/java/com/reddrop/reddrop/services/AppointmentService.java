package com.reddrop.reddrop.services;

import com.reddrop.reddrop.config.RedDropProperties;
import com.reddrop.reddrop.dtos.appointment.AppointmentResponse;
import com.reddrop.reddrop.dtos.appointment.BookAppointmentRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityQuestionnaireRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityResultResponse;
import com.reddrop.reddrop.entities.Appointment;
import com.reddrop.reddrop.entities.Slot;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.enums.NotificationCategory;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.*;
import com.reddrop.reddrop.realtime.RealtimeEventPublisher;
import com.reddrop.reddrop.repositories.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.*;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final UserService userService;
    private final EligibilityRuleEngine eligibilityRuleEngine;
    private final SlotService slotService;
    private final AppointmentRepository appointmentRepository;
    private final NotificationService notificationService;
    private final RealtimeEventPublisher realtimeEventPublisher;
    private final CenterService centerService;
    private final RedDropProperties properties;

    private static final ZoneId zoneId = ZoneId.of("Africa/Casablanca");
    private static final DateTimeFormatter HUMAN_DATE = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm").withZone(zoneId);

    @Transactional
    public List<AppointmentResponse> listMine(UUID donorId){
        List<Appointment> appointments = appointmentRepository.findByUser_IdOrderByScheduledAtDesc(donorId);
        return AppointmentResponse.toList(appointments);
    }

    @Transactional
    public AppointmentResponse myPending(UUID donorId){
        Appointment pending = appointmentRepository.findByUser_IdAndAppointmentStatus(donorId,
                AppointmentStatus.PENDING_WAITING_FOR_DONOR).orElse(null);
        if (pending == null)
            return null;
        return AppointmentResponse.from(pending);
    }

    @Transactional
    public EligibilityResultResponse check(UUID donorId, EligibilityQuestionnaireRequest request) {
        List<String> failedList = eligibilityRuleEngine.evaluate(userService.getEntity(donorId),request);
        if (!failedList.isEmpty())
            throw new NotEligibleException(failedList);
        return new EligibilityResultResponse(true,failedList);
    }

    @Transactional
    public void releasePendingSeat(UUID userId) {
        Appointment pendingAppointment = appointmentRepository.findByUser_IdAndAppointmentStatus(userId,
                AppointmentStatus.PENDING_WAITING_FOR_DONOR).orElse(null);
        if (pendingAppointment == null)
            return;
        lockForUpdate(pendingAppointment.getId());
        if (!pendingAppointment.isPending())
            return;
        Slot lockedSlot = slotService.lockForUpdate(pendingAppointment.getSlot().getId());
        slotService.recordSeatReleased(lockedSlot);
        pendingAppointment.setAppointmentStatus(AppointmentStatus.DONOR_DID_NOT_SHOW_UP);
    }

    @Transactional
    public AppointmentResponse book(UUID donorId, BookAppointmentRequest request){
        User donor = userService.getEntity(donorId);

        Slot lockedSlot = slotService.lockForUpdate(request.slotId());

        if (!lockedSlot.getStartsAt().isAfter(Instant.now()))
            throw new BadRequestException("SLOT_IN_THE_PAST","That slot has already passed you cannot book slot in the past");

        if (lockedSlot.isFull())
            throw new ConflictException("SLOT_FULL", "cannot book this slot is already at maximum capacity");

        if (appointmentRepository.existsByUser_IdAndAppointmentStatus(donorId, AppointmentStatus.PENDING_WAITING_FOR_DONOR))
            throw new ConflictException("ALREADY_HAS_PENDING_APPOINTMENT", "you already have an appointment waiting cancel it before booking new one");

        List<String> failedRules = eligibilityRuleEngine.evaluate(donor,request.questionnaire());
        if (!failedRules.isEmpty())
            throw new NotEligibleException(failedRules);

        Appointment appointment = new Appointment();
        appointment.setSlot(lockedSlot);
        appointment.setAppointmentStatus(AppointmentStatus.PENDING_WAITING_FOR_DONOR);
        appointment.setUser(donor);
        appointment.setCenter(lockedSlot.getCenter());
        appointment.setScheduledAt(lockedSlot.getStartsAt());
        appointment.setCreatedAt(Instant.now());
        Appointment saved = appointmentRepository.save(appointment);

        slotService.recordSeatTaken(lockedSlot);
        AppointmentResponse appointmentResponse = AppointmentResponse.from(saved);

        TransfusionCenter center = saved.getCenter();
        notificationService.notify(donor, NotificationCategory.APPOINTMENT_BOOKED, "notification.APPOINTMENT_BOOKED",
                center.getCenterName(),HUMAN_DATE.format(saved.getScheduledAt()));
        realtimeEventPublisher.appointmentChanged(center.getId(),appointmentResponse);
        realtimeEventPublisher.analyticsChanged(center.getId());

        return appointmentResponse;
    }

    @Transactional
    public AppointmentResponse cancel(UUID appointmentId,UUID donorId){
        Appointment lockedAppointment = lockForUpdate(appointmentId);
        if(!lockedAppointment.getUser().getId().equals(donorId))
            throw new ForbiddenException("NOT_YOUR_APPOINTMENT","that is not your appointment");
        if (!lockedAppointment.isPending())
            throw new ConflictException("APPOINTMENT_NOT_PENDING","you can cancel only pending appointment");
        Instant now = Instant.now().atZone(zoneId).minusHours(properties.getCancellationCutoffHours()).toInstant();
        if (now.isAfter(lockedAppointment.getScheduledAt()))
            throw new ConflictException("CANCELLATION_TOO_LATE", "you cannot cancel appointment");

        lockedAppointment.setAppointmentStatus(AppointmentStatus.CANCELLED_BY_DONOR);
        Appointment saved = appointmentRepository.save(lockedAppointment);
        AppointmentResponse response = AppointmentResponse.from(saved);
        Slot lockedSlot = slotService.lockForUpdate(saved.getSlot().getId());
        slotService.recordSeatReleased(lockedSlot);

        notificationService.notify(saved.getUser(), NotificationCategory.APPOINTMENT_CANCELLED,
                "notification.APPOINTMENT_CANCELLED",
                saved.getCenter().getCenterName(), HUMAN_DATE.format(saved.getScheduledAt()));
        realtimeEventPublisher.appointmentChanged(saved.getCenter().getId(), response);
        realtimeEventPublisher.analyticsChanged(saved.getCenter().getId());
        return response;
    }

    @Transactional
    public List<AppointmentResponse> listForCenterBetween(UUID actorId, SystemRole actorRole, UUID centerId, Instant from, Instant to){
       centerService.requireStaffOf(actorId,actorRole,centerId);

       Instant strictFrom = from.atZone(zoneId).withMinute(0).withSecond(0).withNano(0).toInstant();
       Instant strictTo = to.atZone(zoneId).withMinute(0).withSecond(0).withNano(0).toInstant();
       if (!strictTo.isAfter(strictFrom))
           throw new BadRequestException("DATE_RANGE_INVALID", "provided dates 'from' cannot be after 'to'");

       List<Appointment> appointments = appointmentRepository
               .findByCenter_IdAndScheduledAtBetweenOrderByScheduledAtAsc(centerId,strictFrom,strictTo);
       return AppointmentResponse.toList(appointments);
    }

    @Transactional
    public List<AppointmentResponse> listOverdue(UUID actorId,SystemRole actorRole,UUID centerId){
        centerService.requireStaffOf(actorId,actorRole,centerId);

        List<Appointment> appointments = appointmentRepository.findByCenter_IdAndAppointmentStatusAndScheduledAtBeforeOrderByScheduledAtAsc(centerId,
                 AppointmentStatus.PENDING_WAITING_FOR_DONOR,Instant.now());
        return AppointmentResponse.toList(appointments);
    }

    @Transactional
    public AppointmentResponse markNoShow(UUID appointmentId,UUID actorId,SystemRole actorRole){
        Appointment lockedAppointment = lockForUpdate(appointmentId);
         centerService.requireStaffOf(actorId,actorRole,lockedAppointment.getCenter().getId());
        if (!lockedAppointment.isPending())
            throw new ConflictException("APPOINTMENT_NOT_PENDING","only pending appointment can be marked no-show");
        if (lockedAppointment.getScheduledAt().isAfter(Instant.now()))
            throw new ConflictException("APPOINTMENT_NOT_PAST_YET","cannot mark incoming appointment no-show");
        lockedAppointment.setAppointmentStatus(AppointmentStatus.DONOR_DID_NOT_SHOW_UP);
        Appointment saved = appointmentRepository.save(lockedAppointment);
        AppointmentResponse response = AppointmentResponse.from(saved);

        notificationService.notify(lockedAppointment.getUser() , NotificationCategory.APPOINTMENT_NO_SHOW,
                "notification.APPOINTMENT_NO_SHOW", lockedAppointment.getCenter().getCenterName(),
                HUMAN_DATE.format(lockedAppointment.getScheduledAt()));
        realtimeEventPublisher.appointmentChanged(saved.getCenter().getId(), response);
        realtimeEventPublisher.analyticsChanged(saved.getCenter().getId());

        return response;
    }

    @Transactional
    public Appointment lockForUpdate(UUID appointmentId){
        return appointmentRepository.findForUpdateById(appointmentId)
                .orElseThrow(() -> new NotFoundException("APPOINTMENT_NOT_FOUND",appointmentId));
    }

}
