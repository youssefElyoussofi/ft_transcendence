package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.center.CenterRequest;
import com.reddrop.reddrop.dtos.center.CenterResponse;
import com.reddrop.reddrop.dtos.center.CenterSearchResult;
import com.reddrop.reddrop.services.CenterSearchService;
import com.reddrop.reddrop.services.CenterService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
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
}
