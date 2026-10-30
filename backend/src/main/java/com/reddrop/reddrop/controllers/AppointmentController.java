package com.reddrop.reddrop.controllers;


import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.appointment.EligibilityQuestionnaireRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityResultResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequiredArgsConstructor
@RestController
@RequestMapping(ApiPaths.V1 + "/appointments")
public class AppointmentController {
    private final AppointmentService appointmentService;

    @RequestMapping("/eligibility-check")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<EligibilityResultResponse> checkEligibility(@AuthenticationPrincipal AuthenticatedUser me, @Valid @RequestBody EligibilityQuestionnaireRequest request){
        return ResponseEntity.ok(appointmentService.check(me.getId(),request));
    }
}
