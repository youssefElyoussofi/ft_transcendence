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
    public List<Slot> seedToday(TransfusionCenter center){
        List<Slot> slots = new ArrayList<>();
        LocalDate dateNow = LocalDate.now(zoneId);

        for (int i = 8; i < 18; i++){

            if (i > 11 && i < 14)
                continue;
            Slot slot = new Slot();
            slot.setStartsAt(LocalDateTime.of(dateNow,LocalTime.of(i,0)).atZone(zoneId).toInstant());
            slot.setEndsAt(LocalDateTime.of(dateNow, LocalTime.of(i,0).plusHours(1)).atZone(zoneId).toInstant());
            slot.setCapacity(5);
            slot.setCenter(center);
            slots.add(slot);
        }
        slotRepository.saveAll(slots);
        return slots;
    }

    @Transactional
    public List<Slot> seedFuture(TransfusionCenter center) {
        List<Slot> slots = new ArrayList<>();
        LocalDate dateNow = LocalDate.now(zoneId);

        for (int day = 1; day < 3; day++){
            for (int j = 8; j < 18; j++) {

                if (j > 11 && j < 14)
                    continue;

                LocalTime hour = LocalTime.of(j, 0);
                Slot slot = new Slot();
                slot.setStartsAt(LocalDateTime.of(dateNow.plusDays(day), hour).atZone(zoneId).toInstant());
                slot.setEndsAt(LocalDateTime.of(dateNow.plusDays(day), hour.plusHours(1)).atZone(zoneId).toInstant());
                slot.setCapacity(10);
                slot.setCenter(center);
                slots.add(slot);

            }
        }
        slotRepository.saveAll(slots);
        return slots;
    }
}
