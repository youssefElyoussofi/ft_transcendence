package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.center.BloodStockResponse;
import com.reddrop.reddrop.dtos.center.CenterResponse;
import com.reddrop.reddrop.dtos.center.CenterSearchResult;
import com.reddrop.reddrop.dtos.slot.SlotResponse;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class CenterSearchService {
    private final CenterService centerService;
    private final SlotService slotService;

    public CenterSearchResult describe(UUID centerId) {
        CenterResponse center = centerService.get(centerId);
        return describe(center);
    }

    private CenterSearchResult describe(CenterResponse center) {
        List<SlotResponse> list = slotService.listBookable(center.id());
        SlotResponse nextAvailableSlot = list.isEmpty() ? null : list.get(0);
        int availableSlotCount = list.size();
        List<BloodStockResponse> stock = centerService.listStock(center.id());

        return new CenterSearchResult(center, nextAvailableSlot, availableSlotCount, stock);
    }

    public List<CenterSearchResult> searchByCity(String city) {
        return centerService.findByCity(city)
                .stream()
                .map(this::describe)
                .toList();
    }
}
