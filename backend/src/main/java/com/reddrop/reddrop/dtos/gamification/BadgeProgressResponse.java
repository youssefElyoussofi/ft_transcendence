package com.reddrop.reddrop.dtos.gamification;

import java.util.List;

public record BadgeProgressResponse(int donationsCount, List<BadgeResponse> badges,BadgeResponse nextBadge,
                                    int donationsToNext, int progressPercent) {
}
