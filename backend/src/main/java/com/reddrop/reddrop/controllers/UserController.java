package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.user.UpdateProfileRequest;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.UserService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.V1 + "/users")
@AllArgsConstructor
public class UserController {

    private final UserService userService;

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

}
