package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.slot.CreateSlotRequest;
import com.reddrop.reddrop.dtos.slot.GenerateSlotsRequest;
import com.reddrop.reddrop.dtos.slot.SlotResponse;
import com.reddrop.reddrop.entities.Slot;
import com.reddrop.reddrop.entities.TransfusionCenter;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.BadRequestException;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.realtime.RealtimeEventPublisher;
import com.reddrop.reddrop.repositories.SlotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.*;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SlotService {
    private final SlotRepository slotRepository;
    private final CenterService centerService;
    private final RealtimeEventPublisher realtimeEventPublisher;
    public ZoneId zoneId = ZoneId.of("Africa/Casablanca");

    public List<SlotResponse> listBookable(UUID centerId) {
        return SlotResponse.toList(slotRepository.getUpComingSlotsByCenterId(centerId,Instant.now()));
    }

    public List<SlotResponse> listForManagement(UUID actorId,SystemRole actorRole,UUID centerId, LocalDate startDay, LocalDate endDay){
        centerService.requireStaffOf(actorId,actorRole,centerId);

        Instant startInstant = startDay.atStartOfDay().atZone(zoneId).toInstant();
        Instant endInstant = endDay.atTime(LocalTime.MAX).atZone(zoneId).toInstant();

        return SlotResponse.toList(slotRepository.getSlotsBetween(centerId,startInstant,endInstant));
    }

    @Transactional
    public List<SlotResponse> create(UUID actorId, SystemRole actorRole, UUID centerId, CreateSlotRequest request){

        TransfusionCenter center = centerService.requireStaffOf(actorId,actorRole,centerId);

        LocalDate slotDate = request.startsAt().atZone(zoneId).toLocalDate();
        LocalTime strictStartAtHour = LocalTime.of(request.startsAt().atZone(zoneId).getHour(),0);
        LocalTime strictEndAtHour = LocalTime.of(request.endsAt().atZone(zoneId).getHour(),0);

        if (!strictEndAtHour.isAfter(strictStartAtHour)) {
            throw new BadRequestException("SLOT_END_BEFORE_START",
                    "The slot must end after it starts");
        }

        if (slotRepository.existsByCenterIdAndStartsAt(centerId, LocalDateTime.of(slotDate,strictStartAtHour).atZone(zoneId).toInstant())) {
            throw new ConflictException("SLOT_ALREADY_EXISTS",
                    "This center already has a slot starting at that time");
        }

        List<Slot> slots = new ArrayList<>();
        for (LocalTime time = strictStartAtHour; time.isBefore(strictEndAtHour); time= time.plusHours(1)){
            Instant start = LocalDateTime.of(slotDate,time).atZone(zoneId).toInstant();
            Instant end = LocalDateTime.of(slotDate,time.plusHours(1)).atZone(zoneId).toInstant();
            if (slotRepository.existsByCenterIdAndStartsAt(centerId,start))
                continue;
            Slot slot = new Slot();
            slot.setStartsAt(start);
            slot.setEndsAt(end);
            slot.setCenter(center);
            slot.setCapacity(request.capacity());
            slot.setBookedCount(0);
            slots.add(slot);
        }
        slotRepository.saveAll(slots);
        List<Slot> responseSlots = slotRepository.findByCenterIdAndStartsAtBetween(centerId,
                LocalDateTime.of(slotDate,strictStartAtHour).atZone(zoneId).toInstant(),
                LocalDateTime.of(slotDate,strictEndAtHour).atZone(zoneId).toInstant());
        return SlotResponse.toList(responseSlots);
    }

    @Transactional
    public void deleteSlot(UUID actorId ,UUID slotId, SystemRole actorRole){

        Slot slot = getEntity(slotId);
        centerService.requireStaffOf(actorId,actorRole,slot.getCenter().getId());

        if (slot.getBookedCount() > 0)
            throw new ConflictException("SLOT_BOOKED","cannot delete slot have already donors book on it");

        slotRepository.deleteById(slotId);
    }

    public List<SlotResponse> generateSlots(UUID actorId,SystemRole actorRole,UUID centerId,GenerateSlotsRequest request){

        // need return of that function to pass it to slot when create it inside loop
        centerService.requireStaffOf(actorId,actorRole,centerId);
        if(request.fromDate().compareTo(request.toDate()) >= 0)
            throw new BadRequestException("generate_slots","cannot generate slots from date before end date");
        if (request.toDate().compareTo(request.fromDate().plusDays(90)) > 0)
            throw new BadRequestException("generate_slots","cannot generate slots more than 90 days");
        if (request.dailyStart().compareTo(request.dailyEnd()) >= 0)
            throw new BadRequestException("generate_slots","daily start of slots cannot be after  daily end");


        LocalTime strictStartAt = request.dailyStart().withMinute(0).withSecond(0).withNano(0);
        LocalTime strictEndsAt = request.dailyEnd().withMinute(0).withSecond(0).withNano(0);

        List<SlotResponse> slots = new ArrayList<>();
        for (LocalDate day = request.fromDate();request.toDate().compareTo(day) > 0;day = day.plusDays(1)){

            if (request.skipWeekends() && isWeekendDay(day))
                continue;
            for (LocalTime time = strictStartAt;strictEndsAt.compareTo(time) > 0;time = time.plusHours(1)){

                Instant start = LocalDateTime.of(day,time).atZone(zoneId).toInstant();
                Instant end = LocalDateTime.of(day,time.plusHours(1)).atZone(zoneId).toInstant();

                if (start.isBefore(Instant.now()) || slotRepository.existsByStartsAt(start))
                    continue;

                Slot slot = new Slot();
                slot.setStartsAt(start);
                slot.setEndsAt(end);
                slot.setCapacity(request.capacity());
                slot.setBookedCount(0);
                slot.setCenter(new TransfusionCenter());

                Slot saved = slotRepository.save(slot);
                slots.add(SlotResponse.from(saved));
            }
        }
        return slots;
    }

    private boolean isWeekendDay(LocalDate date){
        DayOfWeek day = date.getDayOfWeek();
        return day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY;
    }

    @Transactional
    public void recordSeatTaken(Slot lockedSlot){
        if (lockedSlot.isFull())
            throw new ConflictException("SLOT_FULL", "cannot take seat this slot is already at maximum capacity");
        lockedSlot.setBookedCount(lockedSlot.getBookedCount() + 1);
        Slot saved = slotRepository.save(lockedSlot);
        broadcast(saved);
    }

    @Transactional
    public Slot recordSeatReleased(Slot lockedSlot){
        if (lockedSlot.getBookedCount() > 0)
            lockedSlot.setBookedCount(lockedSlot.getBookedCount() - 1);
        Slot saved = slotRepository.save(lockedSlot);
        broadcast(saved);
        return saved;
    }

    Slot lockForBooking(UUID slotId){
        return slotRepository.findForUpdateById(slotId).orElseThrow(() -> new NotFoundException("SLOT_NOT_FOUN",slotId));
    }

    Slot getEntity(UUID slotId){
        return slotRepository.findById(slotId).orElseThrow(() -> new NotFoundException("SLOT_NOT_FOUND",slotId));
    }

    void broadcast(Slot slot){
        realtimeEventPublisher.slotChanged(slot.getCenter().getId(),SlotResponse.from(slot));
    }
}
