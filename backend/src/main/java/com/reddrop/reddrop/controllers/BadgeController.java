package com.reddrop.reddrop.controllers;

import com.reddrop.reddrop.config.ApiPaths;
import com.reddrop.reddrop.dtos.gamification.BadgeProgressResponse;
import com.reddrop.reddrop.dtos.gamification.BadgeResponse;
import com.reddrop.reddrop.security.AuthenticatedUser;
import com.reddrop.reddrop.services.BadgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping(ApiPaths.V1 + "/badges")
public class BadgeController {
    private final BadgeService badgeService;

    @GetMapping("/mine")
    @PreAuthorize("isAuthenticated()")
    public BadgeProgressResponse mine(@AuthenticationPrincipal AuthenticatedUser me){
        return badgeService.progressFor(me.getId());
    }

}
