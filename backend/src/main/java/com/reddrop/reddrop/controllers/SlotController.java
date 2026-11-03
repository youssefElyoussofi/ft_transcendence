package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.slot.CreateSlotRequest;
import com.reddrop.reddrop.dtos.slot.SlotResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.SlotService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1)
@RequiredArgsConstructor
public class SlotController {
    private final SlotService slotService;

    @PostMapping("/centers/{centerId}/slots")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public ResponseEntity<SlotResponse> createSlot(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId, @Valid @RequestBody CreateSlotRequest request){
        return ResponseEntity.ok(slotService.createSlot(me.getId(),me.getRole(),centerId,request));
    }

    @DeleteMapping("slots/{slotId}")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public ResponseEntity<Void> deleteSlot(@AuthenticationPrincipal AuthenticatedUser me,@PathVariable UUID slotId){
        slotService.deleteSlot(me.getId(),slotId,me.getRole());
        return ResponseEntity.noContent().build();
    }
}
