package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.analytic.Dashboard;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.AnalyticsService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1 + "/analytics")
@AllArgsConstructor
public class AnalyticsController {
    private final AnalyticsService analyticsService;

    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN', 'CENTER_STAFF')")
    @ResponseStatus(HttpStatus.OK)
    @GetMapping("/dashboard")
    public Dashboard dashboard(@AuthenticationPrincipal AuthenticatedUser me,
                               @RequestParam(required = false) UUID centerId,
                               @RequestParam(required = false) Instant from,
                               @RequestParam(required = false) Instant to) {
        return analyticsService.dashboard(me.getId(), me.getRole(), centerId, from, to);
    }

    @GetMapping("/export.csv")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN', 'CENTER_STAFF')")
    public ResponseEntity<String> exportCsv(
            @AuthenticationPrincipal AuthenticatedUser me,
            @RequestParam(required = false) UUID centerId,
            @RequestParam(required = false) Instant from,
            @RequestParam(required = false) Instant to) {

        String csv = analyticsService.exportCsv(me.getId(), me.getRole(), centerId, from, to);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, "text/csv; charset=UTF-8")
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"reddrop-appointments.csv\"")
                .body("\uFEFF" + csv);
    }
}
