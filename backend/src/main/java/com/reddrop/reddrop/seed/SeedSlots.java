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
        LocalDate date = LocalDate.now();

        for (int i = 0; i < centers.size(); i++) {

            for (int j = 0; j < 4; j++) {

                int day = i == 0 ? 10 : 1;
                LocalTime hour = LocalTime.of(i < 2 ? (8 + j) : (14 + j), 0);

                Slot slot = new Slot();
                slot.setStartsAt(LocalDateTime
                        .of(i < 2 ? date.minusDays(day) : date.plusDays(day + j), hour).atZone(zoneId).toInstant());
                slot.setEndsAt(LocalDateTime
                        .of(i < 2 ? date.minusDays(day) : date.plusDays(day + j), hour.plusHours(1)).atZone(zoneId).toInstant());
                slot.setCapacity(i < 2 ? 4 : 2);
                slot.setCenter(centers.get(i));
                slots.add(slot);
            }
        }

        System.out.println("--------------------slots-----------------");
        System.out.println("slot in past from 2 days: ");
        Instant now = Instant.now();
        for (Slot slot : slots){
            if (slot.getStartsAt().isBefore(now.atZone(zoneId).minusDays(2).toInstant())){
                System.out.println("slot : " + slot.getId() + " center " + slot.getCenter().getCenterName() + " startsAt : " + slot.getStartsAt());
            }
        }
        System.out.println("slot in past form now: ");
        for (Slot slot : slots){
            if (slot.getStartsAt().isBefore(now)){
                System.out.println("slot : " + slot.getId() + " center " + slot.getCenter().getCenterName() + " startsAt : " + slot.getStartsAt());
            }
        }
        System.out.println("slot in future : ");

        for (Slot slot : slots){
            if (slot.getStartsAt().isAfter(now)){
                System.out.println("slot : " + slot.getId() + " center " + slot.getCenter().getCenterName() + " startsAt : " + slot.getStartsAt());
            }
        }
        return slotRepository.saveAll(slots);
    }
}
