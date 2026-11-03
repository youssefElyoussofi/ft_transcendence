package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.slot.CreateSlotRequest;
import com.reddrop.reddrop.dtos.slot.SlotResponse;
import com.reddrop.reddrop.entities.Slot;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.BadRequestException;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.realtime.RealtimeEventPublisher;
import com.reddrop.reddrop.repositories.SlotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SlotService {
    private final SlotRepository slotRepository;
    private final CenterService centerService;
    private final RealtimeEventPublisher realtimeEventPublisher;

    public List<SlotResponse> listBookable(UUID centerId) {
        return List.of();
    }

    @Transactional
    public SlotResponse createSlot(UUID actorId, SystemRole actorRole, UUID centerId, CreateSlotRequest request){
        // this method check if super admin or center staff
         centerService.requireStaffOf(actorId,actorRole,centerId);

        if(!request.endsAt().isAfter(request.createdAt()))
            throw new BadRequestException("slot","cannot end before create");

        Slot slot = new Slot();
        slot.setCreatedAt(request.createdAt());
        slot.setEndsAt(request.endsAt());
        slot.setCenter(centerService.getEntity(centerId));
        slot.setCapacity(request.capacity());
        slot.setBookedCount(0);

        Slot saved = slotRepository.save(slot);
        broadcast(saved.getCenter().getId(),saved);
        return SlotResponse.from(saved);
    }

    public void deleteSlot(UUID actorId ,UUID slotId, SystemRole actorRole){

        Slot slot = getEntity(slotId);
        centerService.requireStaffOf(actorId,actorRole,slot.getCenter().getId());

        if (slot.getBookedCount() > 0)
            throw new ConflictException("slot","cannot delete slot have already donors book on it");

        slotRepository.deleteById(slotId);
    }

    Slot getEntity(UUID slotId){
        return slotRepository.findById(slotId).orElseThrow(() -> new NotFoundException("slot not found",slotId));
    }

    void broadcast(UUID centerId, Slot slot){
        realtimeEventPublisher.slotChanged(centerId,SlotResponse.from(slot));
    }
}
