package com.reddrop.reddrop.dtos.appointment;

import com.reddrop.reddrop.entities.Appointment;
import com.reddrop.reddrop.entities.Slot;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.AppointmentStatus;
import com.reddrop.reddrop.enums.BloodType;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

public record AppointmentResponse(UUID id, UUID userId, String donorName, String donorEmail, String donorPhoneNumber, BloodType donorBloodType,
                                  UUID centerId, String centerName, String centerCity, String centerAddress,
                                  UUID slotId, Instant scheduledDateAndTime, Instant slotEndsAt, AppointmentStatus currentDonationStatus,
                                  String validatedByName, Instant validatedAt, Instant createdAt) {

    public static AppointmentResponse from(Appointment appointment){

        User donor = appointment.getUser();
        TransfusionCenter center = appointment.getCenter();
        Slot slot = appointment.getSlot();

        return new AppointmentResponse(
                appointment.getId(),
                donor.getId(),
                donor.getName(),
                donor.getEmail(),
                donor.getPhoneNumber(),
                donor.getBloodType(),
                center.getId(),
                center.getCenterName(),
                center.getCenterCityLocation(),
                center.getPhysicalAddress(),
                slot.getId(),
                appointment.getScheduledAt(),
                slot.getEndsAt(),
                appointment.getAppointmentStatus(),
                appointment.getValidatedByUser() == null ? null: appointment.getValidatedByUser().getName(),
                appointment.getValidatedAt(),
                appointment.getCreatedAt());
    }

    public static List<AppointmentResponse> toList(List<Appointment> appointments){
        List<AppointmentResponse> appointmentResponseList = new ArrayList<>(appointments.size());
        for (Appointment appointment : appointments){
            appointmentResponseList.add(AppointmentResponse.from(appointment));
        }

        return appointmentResponseList;
    }
}
