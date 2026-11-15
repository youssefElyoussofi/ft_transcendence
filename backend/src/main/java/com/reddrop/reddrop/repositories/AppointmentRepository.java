package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Appointment;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.enums.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<Appointment,UUID> {

    boolean existsByUser_IdAndAppointmentStatus(UUID userId,AppointmentStatus appointmentStatus);

    List<Appointment> findByUser_IdOrderByScheduledDateAndTimeDesc(UUID userId);

    Optional<Appointment> findByUser_IdAndAppointmentStatus(UUID userId, AppointmentStatus appointmentStatus);

    Optional<Appointment>  findByIdAndUser_Id(UUID appointmentId,UUID userId);
}
