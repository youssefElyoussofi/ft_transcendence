package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.center.*;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.CenterSearchService;
import com.reddrop.reddrop.services.CenterService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;


@RestController
@RequestMapping(ApiPaths.V1 + "/centers")
@AllArgsConstructor
public class CenterController {
    private final CenterService centerService;
    private final CenterSearchService centerSearchService;

    @PostMapping
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    @ResponseStatus(HttpStatus.CREATED)
    public CenterResponse create(@Valid @RequestBody CenterRequest request) {
        return centerService.create(request);
    }

    @GetMapping
    public ResponseEntity<List<CenterResponse>> listAll() {
        List<CenterResponse> centers = centerService.listAll();
        return ResponseEntity.ok(centers);
    }

    @GetMapping("/{id}")
    public  ResponseEntity<CenterSearchResult> getCenter(@PathVariable UUID id) {
        return ResponseEntity.ok(centerSearchService.describe(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<CenterResponse> update(@PathVariable UUID id, @Valid @RequestBody CenterRequest request) {
        return ResponseEntity.ok(centerService.update(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        centerService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/staff")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<CenterStaffResponse> assignStaff(@Valid @RequestBody AssignStaffRequest request, @PathVariable(name = "id") UUID centerId) {
        CenterStaffResponse centerStaffResponse = centerService.assignStaff(request.userId(), centerId);
        return ResponseEntity.ok(centerStaffResponse);
    }

    @DeleteMapping("/staff/{userId}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void unassignStaff(@PathVariable UUID userId) {
        centerService.unassignStaff(userId);
    }

    @GetMapping("/my")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public ResponseEntity<CenterResponse> getMyCenter(@AuthenticationPrincipal AuthenticatedUser me) {
        return centerService.findMyCenter(me.getId(), me.getRole())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @GetMapping("/{id}/staff")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public List<CenterStaffResponse> listStaff(@AuthenticationPrincipal AuthenticatedUser me, @PathVariable(name = "id") UUID centerId) {
        return centerService.listStaff(me.getId(), me.getRole(), centerId);
    }

    @GetMapping("/search")
    public List<CenterSearchResult> searchByCity(@RequestParam(required = false) String city) {
        return centerSearchService.searchByCity(city);
    }

    @GetMapping("/cities")
    public List<String> listCities() {
        return centerService.listCities();
    }

    //
//    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    @GetMapping("/{id}/stock")
    public List<BloodStockResponse> listStock(@PathVariable(name = "id") UUID centerId) {
        return centerService.listStock(centerId);
    }

    @PutMapping("/{id}/stock")
    @PreAuthorize("hasAnyRole('SYSTEM_ADMIN','CENTER_STAFF')")
    public BloodStockResponse updateStock(@Valid @RequestBody UpdateBloodStockRequest request, @PathVariable(name = "id") UUID centerId, @AuthenticationPrincipal AuthenticatedUser me) {
        return centerService.updateStock(me.getId(), me.getRole(), centerId, request);
    }

}
