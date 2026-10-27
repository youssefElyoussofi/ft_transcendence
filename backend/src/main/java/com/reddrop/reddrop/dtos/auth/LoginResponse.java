package com.reddrop.reddrop.dtos.auth;


import com.reddrop.reddrop.dtos.user.UserResponse;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
public class LoginResponse {
    private boolean twoFactorRequired;
    private String challengeToken;
    private UserResponse user;


    public static LoginResponse completed(UserResponse user) {
        return new LoginResponse(false, null, user);
    }


    public static LoginResponse twoFactorChallenge(String challengeToken) {
        return new LoginResponse(true, challengeToken, null);
    }

}
