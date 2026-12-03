package com.reddrop.reddrop.seed;

import com.reddrop.reddrop.entities.Slot;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.repositories.SlotRepository;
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

    List<Slot> seed(List<TransfusionCenter> centers){
        List<Slot> slots = new ArrayList<>();
        LocalDate dateNow = LocalDate.now(zoneId);


        for (int i = 8; i < 16; i++){

            if (i > 9 && i < 13)
                continue;
            Slot slot = new Slot();
            slot.setStartsAt(LocalDateTime.of(dateNow,LocalTime.of(i,0)).atZone(zoneId).toInstant());
            slot.setEndsAt(LocalDateTime.of(dateNow, LocalTime.of(i,0).plusHours(1)).atZone(zoneId).toInstant());
            slot.setCapacity(5);
            slot.setCenter(centers.getFirst());
            slots.add(slot);
        }

        // create slots for others centers in the future with 2 slots (8 -> 9) and (9 -> 10)
        for (int i = 1; i < centers.size(); i++) {
            for (int j = 0; j < 2; j++) {
                LocalTime hour = LocalTime.of(8 + j, 0);
                Slot slot = new Slot();
                slot.setStartsAt(LocalDateTime.of(dateNow.plusDays(i), hour).atZone(zoneId).toInstant());
                slot.setEndsAt(LocalDateTime.of(dateNow.plusDays(i), hour.plusHours(1)).atZone(zoneId).toInstant());
                slot.setCapacity(10);
                slot.setCenter(centers.get(i));
                slots.add(slot);
            }
        }
        return slotRepository.saveAll(slots);
    }
}
