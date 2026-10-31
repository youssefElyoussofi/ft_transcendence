package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.slot.SlotResponse;
import com.reddrop.reddrop.entities.Slot;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class SlotService {
    public List<SlotResponse> listBookable(UUID centerId) {
        return List.of();
    }
}
