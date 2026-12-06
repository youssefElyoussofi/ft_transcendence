package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Appointment;
import com.reddrop.reddrop.enums.AppointmentStatus;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment,UUID> {

    boolean existsByUser_IdAndAppointmentStatus(UUID userId,AppointmentStatus appointmentStatus);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<Appointment> findForUpdateById(UUID appointmentId);

    List<Appointment> findByUser_IdOrderByScheduledAtDesc(UUID userId);

    Optional<Appointment> findByUser_IdAndAppointmentStatus(UUID userId, AppointmentStatus appointmentStatus);

    List<Appointment>  findByCenter_IdAndScheduledAtBetweenOrderByScheduledAtAsc(UUID centerId,Instant start, Instant end);

    List<Appointment> findByCenter_IdAndAppointmentStatusAndScheduledAtBeforeOrderByScheduledAtAsc(UUID centerId,AppointmentStatus status,Instant currTime);

    boolean existsBySlot_Id(UUID slotId);
}
