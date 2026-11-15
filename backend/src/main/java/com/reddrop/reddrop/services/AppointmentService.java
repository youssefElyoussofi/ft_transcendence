package com.reddrop.reddrop.services;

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
import com.reddrop.reddrop.exceptions.BadRequestException;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.NotEligibleException;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.realtime.RealtimeEventPublisher;
import com.reddrop.reddrop.repositories.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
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

    @Transactional
    public List<AppointmentResponse> getAllAppointments(UUID donorId){
        List<Appointment> appointments = appointmentRepository.findByUser_IdOrderByScheduledDateAndTimeDesc(donorId);
        return AppointmentResponse.toList(appointments);
    }

    @Transactional
    public AppointmentResponse getPendingAppointment(UUID donorId){
        Appointment pending = appointmentRepository.findByUser_IdAndAppointmentStatus(donorId,AppointmentStatus.PENDING_WAITING_FOR_DONOR).orElse(null);
        if (pending == null)
            return null;
        return AppointmentResponse.from(pending);
    }


    @Transactional(readOnly = true)
    public EligibilityResultResponse check(UUID donorId, EligibilityQuestionnaireRequest request) {
        List<String> failed = eligibilityRuleEngine.evaluate(userService.getEntity(donorId),request);
        return new EligibilityResultResponse(failed.isEmpty(),failed);
    }

    public void releasePendingSeat(UUID userId) {

    }

    @Transactional
    public AppointmentResponse book(UUID donorId, BookAppointmentRequest request){
        User donor = userService.getEntity(donorId);

        Slot lockedSlot = slotService.lockForBooking(request.slotId());

        if (lockedSlot.getStartsAt().isBefore(Instant.now()))
            throw new BadRequestException("SLOT_IN_THE_PAST","That slot has already passed you cannot book slot in the past");

        if (lockedSlot.isFull())
            throw new ConflictException("SLOT_FULL", "cannot take seat this slot is already at maximum capacity");

        if (appointmentRepository.existsByUser_IdAndAppointmentStatus(donorId, AppointmentStatus.PENDING_WAITING_FOR_DONOR))
            throw new ConflictException("ALREADY_HAS_PENDING_APPOINTMENT", "You already have an appointment waiting. Cancel it before booking another.");

        List<String> failedRules = eligibilityRuleEngine.evaluate(donor,request.questionnaire());
        if (!failedRules.isEmpty())
            throw new NotEligibleException(failedRules);

        Appointment appointment = new Appointment();
        appointment.setSlot(lockedSlot);
        appointment.setAppointmentStatus(AppointmentStatus.PENDING_WAITING_FOR_DONOR);
        appointment.setUser(donor);
        appointment.setCenter(lockedSlot.getCenter());
        appointment.setScheduledDateAndTime(lockedSlot.getStartsAt());
        appointment.setCreatedAt(Instant.now());
        Appointment saved = appointmentRepository.save(appointment);

        slotService.recordSeatTaken(lockedSlot);
        AppointmentResponse appointmentResponse = AppointmentResponse.from(saved);

        TransfusionCenter center = saved.getCenter();
        notificationService.notify(donor, NotificationCategory.APPOINTMENT_BOOKED,"Appointment booked",center.getCenterName());
        realtimeEventPublisher.appointmentChanged(center.getId(),appointmentResponse);
        realtimeEventPublisher.analyticsChanged(center.getId());

        return appointmentResponse;
    }
}
