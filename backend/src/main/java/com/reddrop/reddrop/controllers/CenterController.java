package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.center.CenterRequest;
import com.reddrop.reddrop.dtos.center.CenterResponse;
import com.reddrop.reddrop.services.CenterService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.V1 + "/centers")
@AllArgsConstructor
public class CenterController {
    private final CenterService centerService;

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
}
