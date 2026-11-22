package com.reddrop.reddrop.controllers;


import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.appointment.AppointmentResponse;
import com.reddrop.reddrop.dtos.appointment.BookAppointmentRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityQuestionnaireRequest;
import com.reddrop.reddrop.dtos.appointment.EligibilityResultResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RequiredArgsConstructor
@RestController
@RequestMapping(ApiPaths.V1 + "/appointments")
public class AppointmentController {
    private final AppointmentService appointmentService;

    @PostMapping("/eligibility-check")
    @PreAuthorize("isAuthenticated()")
    @ResponseStatus(HttpStatus.OK)
    public EligibilityResultResponse checkEligibility(@AuthenticationPrincipal AuthenticatedUser me,
                                                      @Valid @RequestBody EligibilityQuestionnaireRequest request){
        return appointmentService.check(me.getId(),request);
    }

    @PostMapping
    @PreAuthorize("hasRole('DONOR_USER')")
    @ResponseStatus(HttpStatus.CREATED)
    public AppointmentResponse book(@AuthenticationPrincipal AuthenticatedUser me,
                                    @Valid @RequestBody BookAppointmentRequest request){
        return appointmentService.book(me.getId(),request);
    }

    @GetMapping("/mine")
    @PreAuthorize("isAuthenticated()")
    @ResponseStatus(HttpStatus.OK)
    public List<AppointmentResponse> listMine(@AuthenticationPrincipal AuthenticatedUser me){
         return appointmentService.listMine(me.getId());
    }

    @GetMapping("/mine/pending")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<AppointmentResponse> myPending(@AuthenticationPrincipal AuthenticatedUser me){
        AppointmentResponse pendingAppointment = appointmentService.myPending(me.getId());
        if (pendingAppointment == null)
            return ResponseEntity.noContent().build();
        return ResponseEntity.ok(pendingAppointment);
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("isAuthenticated()")
    @ResponseStatus(HttpStatus.OK)
    public AppointmentResponse cancel(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID id){
        return appointmentService.cancel(id,me.getId());
    }

    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @GetMapping("/center/{centerId}")
    @ResponseStatus(HttpStatus.OK)
    public List<AppointmentResponse> listForCenter(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId,
                                                   @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant from,
                                                   @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) Instant to){
        return appointmentService.listForCenterBetween(me.getId(),me.getRole(),centerId,from,to);
    }

    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @GetMapping("/center/{centerId}/overdue")
    public ResponseEntity<List<AppointmentResponse>> appointmentsPendingNoShow(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId){
        return ResponseEntity.ok(appointmentService.appointmentsPendingNoShow(me.getId(),me.getRole(),centerId));
    }

    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @PostMapping("/{id}/no-show")
    public ResponseEntity<AppointmentResponse> setAppointmentNoShow(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID id){
        return ResponseEntity.ok(appointmentService.markNoShow(id,me.getId(),me.getRole()));
    }
}
