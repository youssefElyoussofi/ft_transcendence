package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.donation.ValidateDonationResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.DonationValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiPaths.V1 + "/donations")
public class DonationController {
    private final DonationValidationService donationValidationService;

    @PostMapping("/appointments/{appointmentId}/validate")
//    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @ResponseStatus(HttpStatus.OK)
    public ValidateDonationResponse validate(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID appointmentId){
        return donationValidationService.validate(me.getId(),appointmentId,me.getRole());
    }
}
