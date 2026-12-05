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
import com.reddrop.reddrop.repositories.AppointmentRepository;
import com.reddrop.reddrop.repositories.SlotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.*;
import java.util.*;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SlotService {
    private final SlotRepository slotRepository;
    private final CenterService centerService;
    private final RealtimeEventPublisher realtimeEventPublisher;
    private final AppointmentRepository appointmentRepository;
    public ZoneId zoneId = ZoneId.of("Africa/Casablanca");

    @Transactional
    public List<SlotResponse> generate(UUID actorId,SystemRole actorRole,UUID centerId,GenerateSlotsRequest request){

        TransfusionCenter center = centerService.requireStaffOf(actorId,actorRole,centerId);
        if (request.toDate().isBefore(request.fromDate()))
            throw new BadRequestException("DATE_RANGE_INVALID", "the end date is before the start date");
        if (request.fromDate().plusDays(29).isBefore(request.toDate()))
            throw new BadRequestException("DATE_RANGE_TOO_LONG", "cannot generate slots for more than 30 days");
        if (LocalDate.now(zoneId).plusDays(29).isBefore(request.toDate()))
            throw new BadRequestException("DATE_RANGE_TOO_LONG", "cannot generate slots that pass next 30 days");

        LocalTime strictDailyStart = LocalTime.of(request.dailyStart().getHour(),0);
        LocalTime strictDailyEnd = LocalTime.of(request.dailyEnd().getHour(),0);
        if(!strictDailyEnd.isAfter(strictDailyStart))
            throw new BadRequestException("SLOT_END_BEFORE_START", "the daily end time must be after the start time");

        List<Slot> dataSlots = slotRepository.findByCenterIdAndStartsAtBetweenOrderByStartsAt(centerId,
                LocalDateTime.of(request.fromDate(),strictDailyStart).atZone(zoneId).toInstant(),
                LocalDateTime.of(request.toDate(),strictDailyEnd).atZone(zoneId).toInstant());
        Set<Instant> existTimes = new HashSet<>(dataSlots.size());
        for (Slot slot : dataSlots){
            existTimes.add(slot.getStartsAt());
        }
        List<Slot> created = new ArrayList<>();
        Instant now = Instant.now();
        for (LocalDate day = request.fromDate();!day.isAfter(request.toDate());day = day.plusDays(1)){
            if (request.skipWeekends() && isWeekendDay(day))
                continue;
            for (LocalTime time = strictDailyStart;time.isBefore(strictDailyEnd);time = time.plusHours(1)){

                Instant start = LocalDateTime.of(day,time).atZone(zoneId).toInstant();
                Instant end = LocalDateTime.of(day,time.plusHours(1)).atZone(zoneId).toInstant();

                if (start.isBefore(now) || existTimes.contains(start))
                    continue;
                Slot slot = new Slot();
                slot.setStartsAt(start);
                slot.setEndsAt(end);
                slot.setCapacity(request.capacity());
                slot.setBookedCount(0);
                slot.setCenter(center);
                created.add(slot);
            }
        }
        List<Slot> saved = slotRepository.saveAll(created);
        for(Slot slot: saved){
            realtimeEventPublisher.slotChanged(centerId,SlotResponse.from(slot));
        }

        Instant startFrom = request.fromDate().atStartOfDay(zoneId).toInstant();
        Instant endAt = request.toDate().atStartOfDay(zoneId).plusDays(1).minusMinutes(1).toInstant();
        List<Slot> slots = slotRepository.findByCenterIdAndStartsAtBetweenOrderByStartsAt(centerId,startFrom,endAt);
        return SlotResponse.toList(slots);
    }

    private boolean isWeekendDay(LocalDate date){
        DayOfWeek day = date.getDayOfWeek();
        return day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY;
    }

    @Transactional
    public void deleteSlot(UUID actorId ,UUID slotId, SystemRole actorRole){
        Slot slot = getEntity(slotId);
        UUID centerId = slot.getCenter().getId();
        centerService.requireStaffOf(actorId,actorRole,centerId);
        if (slot.getBookedCount() > 0 || appointmentRepository.existsBySlot_Id(slotId))
            throw new ConflictException("SLOT_HAS_BOOKINGS","cannot delete slot have already donors book on it");
        slotRepository.deleteById(slotId);
        realtimeEventPublisher.slotChanged(centerId,SlotResponse.from(slot));
    }

    public List<SlotResponse> listBookable(UUID centerId) {
        Instant currHour = ZonedDateTime.now(zoneId).withMinute(0).withSecond(0).withNano(0).toInstant();
        return SlotResponse.toList(slotRepository.findByCenterIdAndStartsAtGreaterThanEqualOrderByStartsAtAsc(centerId,currHour));
    }

    public List<SlotResponse> listForCenterBetween(UUID actorId,SystemRole actorRole,UUID centerId, Instant from, Instant to){
        centerService.requireStaffOf(actorId,actorRole,centerId);
        Instant start = from.atZone(zoneId).withMinute(0).withSecond(0).withNano(0).toInstant();
        Instant end = to.atZone(zoneId).withMinute(0).withSecond(0).withNano(0).toInstant();
        if (!end.isAfter(start))
            throw new BadRequestException("DATE_RANGE_INVALID", "provided dates 'from' cannot be after 'to'");
        return SlotResponse.toList(slotRepository.findByCenterIdAndStartsAtBetweenOrderByStartsAt(centerId,start,end));
    }

    @Transactional
    public Slot lockForUpdate(UUID slotId){
        return slotRepository.findForUpdateById(slotId).orElseThrow(() -> new NotFoundException("Slot",slotId));
    }

    public Slot getEntity(UUID slotId){
        return slotRepository.findById(slotId).orElseThrow(() -> new NotFoundException("Slot",slotId));
    }

    @Transactional
    public void recordSeatTaken(Slot lockedSlot){
        lockedSlot.setBookedCount(lockedSlot.getBookedCount() + 1);
        Slot saved = slotRepository.save(lockedSlot);
        broadcast(saved);
    }

    @Transactional
    public void recordSeatReleased(Slot lockedSlot){
        if (lockedSlot.getBookedCount() > 0)
            lockedSlot.setBookedCount(lockedSlot.getBookedCount() - 1);
        Slot saved = slotRepository.save(lockedSlot);
        broadcast(saved);
    }

    void broadcast(Slot slot){
        realtimeEventPublisher.slotChanged(slot.getCenter().getId(),SlotResponse.from(slot));
    }
}
