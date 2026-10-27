package com.reddrop.reddrop.repositories;

import com.reddrop.reddrop.enums.SystemRole;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class UserSessionState {
    private SystemRole role;
    private int tokenVersion;
    private boolean twoFactorEnabled;

    public boolean requiresTwoFactorEnrollment() {
        return role != SystemRole.DONOR_USER && !twoFactorEnabled;
    }

}
