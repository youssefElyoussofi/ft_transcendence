package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.slot.CreateSlotRequest;
import com.reddrop.reddrop.dtos.slot.GenerateSlotsRequest;
import com.reddrop.reddrop.dtos.slot.SlotResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.SlotService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1)
@RequiredArgsConstructor
public class SlotController {
    private final SlotService slotService;

    @PostMapping("/centers/{centerId}/slots")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @ResponseStatus(HttpStatus.CREATED)
    public List<SlotResponse> create(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId, @Valid @RequestBody CreateSlotRequest request){
        return slotService.create(me.getId(),me.getRole(),centerId,request);
    }

    @DeleteMapping("/slots/{slotId}")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal AuthenticatedUser me,@PathVariable UUID slotId){
        slotService.deleteSlot(me.getId(),slotId,me.getRole());
    }

    @PostMapping("/centers/{centerId}/slots/generate")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @ResponseStatus(HttpStatus.CREATED)
    public List<SlotResponse> generate(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId,
                                              @Valid @RequestBody GenerateSlotsRequest request){

        return slotService.generate(me.getId(),me.getRole(),centerId,request);
    }

    @GetMapping("/centers/{centerId}/slots")
    @PreAuthorize("isAuthenticated()")
    @ResponseStatus(HttpStatus.OK)
    public List<SlotResponse> futureSlots(@PathVariable UUID centerId){
        System.out.println("test");
        return slotService.listBookable(centerId);
    }

    @GetMapping("/centers/{centerId}/slots/manage")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @ResponseStatus(HttpStatus.OK)
    public List<SlotResponse> slotsBetween(@AuthenticationPrincipal AuthenticatedUser me,
                                           @PathVariable UUID centerId,
                                           @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant from,
                                           @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant to){
        return slotService.listForCenterBetween(me.getId(),me.getRole(),centerId,from,to);
    }
}
