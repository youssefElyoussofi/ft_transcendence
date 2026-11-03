package com.reddrop.reddrop.dtos.slot;

import com.reddrop.reddrop.entities.Slot;

import java.time.Instant;
import java.util.UUID;

public record SlotResponse(UUID slotId, UUID centerId, String centerName, Instant startsAt, Instant endsAt,
                           int capacity, int bookedCount, int remainingSeats, boolean full) {

    public static SlotResponse from(Slot slot){
        return new SlotResponse(slot.getId(),slot.getCenter().getId(), slot.getCenter().getCenterName(),
                slot.getStartsAt(),slot.getEndsAt(),slot.getCapacity(),slot.getBookedCount(),
                slot.remainingSeats(),slot.isFull());
    }
}
