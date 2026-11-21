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
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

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
    public ResponseEntity<EligibilityResultResponse> checkEligibility(@AuthenticationPrincipal AuthenticatedUser me, @Valid @RequestBody EligibilityQuestionnaireRequest request){
        return ResponseEntity.ok(appointmentService.check(me.getId(),request));
    }

    @PostMapping
    @PreAuthorize("hasRole('DONOR_USER')")
    @ResponseStatus(HttpStatus.CREATED)
    public AppointmentResponse book(@AuthenticationPrincipal AuthenticatedUser me, @Valid @RequestBody BookAppointmentRequest request){
        return appointmentService.book(me.getId(),request);
    }

    @PreAuthorize("hasRole('DONOR_USER')")
    @GetMapping("/mine")
    public ResponseEntity<List<AppointmentResponse>> allAppointments(@AuthenticationPrincipal AuthenticatedUser me){
         return ResponseEntity.ok(appointmentService.getAllAppointments(me.getId()));
    }

    @PreAuthorize("hasRole('DONOR_USER')")
    @GetMapping("/mine/pending")
    public ResponseEntity<AppointmentResponse> pendingAppointment(@AuthenticationPrincipal AuthenticatedUser me){
        AppointmentResponse pendingAppointment = appointmentService.getPendingAppointment(me.getId());
        if (pendingAppointment == null)
            return ResponseEntity.noContent().build();
        return ResponseEntity.ok(pendingAppointment);
    }

    @PostMapping("/{id}/cancel")
    @PreAuthorize("hasRole('DONOR_USER')")
    public ResponseEntity<AppointmentResponse> cancel(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID id){
        return ResponseEntity.ok(appointmentService.cancel(id,me.getId()));
    }

    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @GetMapping("/center/{centerId}")
    public ResponseEntity<List<AppointmentResponse>> appointmentsDayForCenter(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable UUID centerId, @RequestParam LocalDate date){
        return ResponseEntity.ok(appointmentService.appointmentsDayForCenter(me.getId(),me.getRole(),centerId,date));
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
