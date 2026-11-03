package com.reddrop.reddrop.realtime;

import com.reddrop.reddrop.dtos.slot.SlotResponse;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class RealtimeEventPublisher {

    public void slotChanged(UUID centerId, SlotResponse slotResponse){
        // just a stub right now
        // logic will be implemented later
    }
}
