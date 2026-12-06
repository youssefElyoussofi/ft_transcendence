package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.entities.Slot;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.repositories.SlotRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.*;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class SeedSlots {
    private final SlotRepository slotRepository;
    private static final ZoneId zoneId = ZoneId.of("Africa/Casablanca");


    @Transactional
    public List<Slot> seed(TransfusionCenter center,LocalDate date, int days,boolean hasEvening, int capacity) {
        List<Slot> slots = new ArrayList<>();

        int end = hasEvening ? 18 : 14;

        for (int day = 0; day < days; day++){
            for (int j = 8; j < end; j++) {

                if (j > 11 && j < 14)
                    continue;

                LocalTime hour = LocalTime.of(j, 0);
                Slot slot = new Slot();
                slot.setStartsAt(LocalDateTime.of(date.plusDays(day), hour).atZone(zoneId).toInstant());
                slot.setEndsAt(LocalDateTime.of(date.plusDays(day), hour.plusHours(1)).atZone(zoneId).toInstant());
                slot.setCapacity(capacity);
                slot.setCenter(center);
                slots.add(slot);
            }
        }
        return slotRepository.saveAll(slots);
    }
}
