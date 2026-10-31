package com.reddrop.reddrop.dtos.center;

import com.reddrop.reddrop.dtos.slot.SlotResponse;

import java.util.List;

public record CenterSearchResult(
        CenterResponse center,
        SlotResponse nextAvailableSlot,
        int availableSlotCount,
        List<BloodStockResponse> stock
) {
}
