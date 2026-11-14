package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.slot.CreateSlotRequest;
import com.reddrop.reddrop.dtos.slot.GenerateSlotsRequest;
import com.reddrop.reddrop.dtos.slot.SlotResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.SlotService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1)
@RequiredArgsConstructor
public class SlotController {
    private final SlotService slotService;

    @PostMapping("/centers/{centerId}/slots")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public ResponseEntity<List<SlotResponse> > createSlot(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId, @Valid @RequestBody CreateSlotRequest request){
        return ResponseEntity.ok(slotService.createSlot(me.getId(),me.getRole(),centerId,request));
    }

    @DeleteMapping("/slots/{slotId}")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public ResponseEntity<Void> deleteSlot(@AuthenticationPrincipal AuthenticatedUser me,@PathVariable UUID slotId){
        slotService.deleteSlot(me.getId(),slotId,me.getRole());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/centers/{centerId}/slots/generate")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public ResponseEntity<List<SlotResponse>> generateSlots(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId,
                                              @Valid @RequestBody GenerateSlotsRequest request){

        return ResponseEntity.ok(slotService.generateSlots(me.getId(),me.getRole(),centerId,request));
    }

    @GetMapping("centers/{centerId}/slots")
    @PreAuthorize("isAuthenticated()")
    public List<SlotResponse> getUpComingSlots(@PathVariable UUID centerId){
        return slotService.listBookable(centerId);
    }

    @GetMapping("centers/{centerId}/slots/manage?from=&to=")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public List<SlotResponse> getSlotsForManagement(@AuthenticationPrincipal AuthenticatedUser me,
                                                    @PathVariable UUID centerId,
                                                    @RequestParam LocalDate from,
                                                    @RequestParam LocalDate to){
        return slotService.listForManagement(me.getId(),me.getRole(),centerId,from,to);
    }
}
