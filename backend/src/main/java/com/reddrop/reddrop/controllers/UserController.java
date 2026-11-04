package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.user.AdminCreateUserRequest;
import com.reddrop.reddrop.dtos.user.AdminUpdateUserRequest;
import com.reddrop.reddrop.dtos.user.UpdateProfileRequest;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.AdminUserService;
import com.reddrop.reddrop.services.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1 + "/users")
@AllArgsConstructor
public class UserController {

    private final UserService userService;
    private final AdminUserService adminUserService;

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponse> me(
            @AuthenticationPrincipal AuthenticatedUser me
    ) {
        return ResponseEntity.ok(userService.get(me.getId()));
    }

    @PutMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponse> updateMe(
            @AuthenticationPrincipal AuthenticatedUser me,
            @Valid @RequestBody UpdateProfileRequest request
    ) {
        return ResponseEntity.ok(userService.updateOwnProfile(me.getId(), request));
    }


    @PutMapping("/me/locale")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<UserResponse> updateLocale(
            @AuthenticationPrincipal AuthenticatedUser me,
            @RequestParam @Pattern(regexp = "en|fr|ar") String locale
    ) {
        return ResponseEntity.ok(userService.updatePreferredLocale(me.getId(), locale));
    }

    @GetMapping
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<List<UserResponse>> search(@RequestParam(required = false) String search) {
        return ResponseEntity.ok(userService.search(search));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<UserResponse> getUser(@PathVariable UUID id) {
        return ResponseEntity.ok(userService.get(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse createUser(@Valid @RequestBody AdminCreateUserRequest request) {
        return adminUserService.create(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public UserResponse update(@Valid @RequestBody AdminUpdateUserRequest request, @PathVariable UUID id) {
        return adminUserService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('SYSTEM_ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable UUID id, @AuthenticationPrincipal AuthenticatedUser me) {
        adminUserService.delete(id, me.getId());
        return ResponseEntity.noContent().build();
    }
}
