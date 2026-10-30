package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.entities.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface AppointmentRepository extends JpaRepository<UUID, Appointment> {
}
