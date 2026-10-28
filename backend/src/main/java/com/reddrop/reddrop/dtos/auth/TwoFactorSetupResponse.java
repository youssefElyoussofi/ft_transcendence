package com.reddrop.reddrop.dtos.auth;

import java.util.List;

public record TwoFactorSetupResponse(
        String secret,
        String qrDataUri,
        List<String> backupCodes
) {
}
