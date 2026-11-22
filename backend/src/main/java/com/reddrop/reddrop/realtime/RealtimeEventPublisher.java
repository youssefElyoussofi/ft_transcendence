package com.reddrop.reddrop.realtime;

import com.reddrop.reddrop.dtos.appointment.AppointmentResponse;
import com.reddrop.reddrop.dtos.slot.SlotResponse;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class RealtimeEventPublisher {
    public record AnalyticsChangedEvent (UUID centerId) {}

    public void slotChanged(UUID centerId, SlotResponse slotResponse){
        // just a stub right now
        // logic will be implemented later
    }

    public void appointmentChanged(UUID centerId, AppointmentResponse appointmentResponse){
        // just a stub right now
        // logic will be implemented later
    }

    public void analyticsChanged(UUID centerId){
        // just a stub right now
        // logic will be implemented later
    }
}
