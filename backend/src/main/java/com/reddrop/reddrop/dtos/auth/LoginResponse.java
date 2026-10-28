package com.reddrop.reddrop.dtos.auth;

import com.reddrop.reddrop.dtos.user.UserResponse;

public record LoginResponse(
        boolean twoFactorRequired,
        String challengeToken,
        UserResponse user
) {

    public static LoginResponse completed(UserResponse user) {
        return new LoginResponse(false, null, user);
    }

    public static LoginResponse twoFactorChallenge(String challengeToken) {
        return new LoginResponse(true, challengeToken, null);
    }
}
