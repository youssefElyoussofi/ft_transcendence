package com.reddrop.reddrop.services;


import com.reddrop.reddrop.dtos.auth.TwoFactorSetupResponse;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.exceptions.BadRequestException;
import com.reddrop.reddrop.exceptions.ConflictException;
import dev.samstevens.totp.code.CodeVerifier;
import dev.samstevens.totp.code.DefaultCodeGenerator;
import dev.samstevens.totp.code.DefaultCodeVerifier;
import dev.samstevens.totp.code.HashingAlgorithm;
import dev.samstevens.totp.exceptions.QrGenerationException;
import dev.samstevens.totp.qr.QrData;
import dev.samstevens.totp.qr.ZxingPngQrGenerator;
import dev.samstevens.totp.secret.DefaultSecretGenerator;
import dev.samstevens.totp.time.SystemTimeProvider;
import dev.samstevens.totp.util.Utils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.core.JacksonException;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TwoFactorService {

    private static final int ALLOWED_TIME_PERIOD_DISCREPANCY = 1;
    private static final int BACKUP_CODE_COUNT = 10;
    private static final int BACKUP_CODE_LENGTH = 8;
    private static final String BACKUP_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;
    private final SecureRandom random = new SecureRandom();
    private final CodeVerifier codeVerifier = buildVerifier();

    private static CodeVerifier buildVerifier() {
        DefaultCodeVerifier verifier = new DefaultCodeVerifier(new DefaultCodeGenerator(), new SystemTimeProvider());
        verifier.setAllowedTimePeriodDiscrepancy(ALLOWED_TIME_PERIOD_DISCREPANCY);
        return verifier;
    }

    @Transactional
    public TwoFactorSetupResponse startEnrollment(UUID userId) {
        var user = userService.getEntity(userId);
        if (user.isTwoFactorEnabled())
            throw new ConflictException("TWO_FACTOR_ALREADY_ENABLED", "two factor already enabled");
        var secret = new DefaultSecretGenerator().generate();
        var plainCodes = generateBackupCodes();
        user.setTwoFactorSecret(secret);
        user.setBackupCodes(writeHashedCodes(plainCodes));
        userService.save(user);
        return new TwoFactorSetupResponse(secret, buildQrDataUri(user.getEmail(), secret), plainCodes);
    }

    @Transactional
    public void confirmEnrollment(UUID userId, String code) {
        var user = userService.getEntity(userId);
        var twoFactorSecret = user.getTwoFactorSecret();
        if (twoFactorSecret == null)
            throw new BadRequestException("TWO_FACTOR_NOT_STARTED", "two factor enrollment never started!");
        if (!codeVerifier.isValidCode(twoFactorSecret, code))
            throw new BadRequestException("TWO_FACTOR_INVALID_CODE", "invalid two factor code!");
        user.setTwoFactorEnabled(true);
        userService.save(user);
    }

    @Transactional
    public boolean verify(User user, String code) {
        var secret = user.getTwoFactorSecret();
        if (secret == null)
            return false;
        if (code.length() == 6 && codeVerifier.isValidCode(secret, code))
            return true;
        return consumeBackupCode(user, code);
    }

    @Transactional
    public void disable(UUID userId, String rawPassword, String code) {
        var user = userService.getEntity(userId);
        if (!user.isTwoFactorEnabled())
            throw new ConflictException("TWO_FACTOR_NOT_ENABLED", "Two-factor authentication is not on");
        if (!userService.passwordMatches(user, rawPassword))
            throw new BadRequestException("INVALID_CREDENTIALS", "Wrong password");
        if (!verify(user, code))
            throw new BadRequestException("TWO_FACTOR_INVALID_CODE", "That code is not valid ");
        user.setTwoFactorEnabled(false);
        user.setTwoFactorSecret(null);
        user.setBackupCodes(null);
        userService.save(user);
    }

    private boolean consumeBackupCode(User user, String candidate) {
        var hashes = readHashedCodes(user.getBackupCodes());
        var normalised = candidate.trim().toUpperCase();

        for (int i = 0; i < hashes.size(); i++) {
            if (passwordEncoder.matches(normalised, hashes.get(i))) {
                hashes.remove(i);
                user.setBackupCodes(writeRawJson(hashes));
                userService.save(user);
                return true;
            }
        }
        return false;
    }

    private List<String> readHashedCodes(String json) {
        if (json == null || json.isBlank())
            return new ArrayList<>();
        try {
            return new ArrayList<>(objectMapper.readValue(json, new TypeReference<List<String>>() {
            }));
        } catch (JacksonException ex) {
            return new ArrayList<>();
        }
    }

    private String buildQrDataUri(String email, String secret) {
        var data = new QrData.Builder()
                .label(email).secret(secret)
                .issuer("RedDrop")
                .algorithm(HashingAlgorithm.SHA1)
                .digits(6).period(30)
                .build();

        var generator = new ZxingPngQrGenerator();
        try {
            return Utils.getDataUriForImage(generator.generate(data), generator.getImageMimeType());
        } catch (QrGenerationException ex) {
            throw new IllegalStateException("Could not render the 2FA QR code", ex);
        }
    }

    private List<String> generateBackupCodes() {
        var list = new ArrayList<String>();

        for (int i = 0; i < BACKUP_CODE_COUNT; i++) {
            int index;
            var sb = new StringBuilder();
            for (int j = 0; j < BACKUP_CODE_LENGTH; j++) {
                index = random.nextInt(BACKUP_CODE_ALPHABET.length());
                sb.append(BACKUP_CODE_ALPHABET.charAt(index));
            }
            list.add(sb.toString());
        }
        return list;
    }

    private String writeHashedCodes(List<String> plainCodes) {
        return writeRawJson(plainCodes.stream().map(passwordEncoder::encode).toList());
    }

    private String writeRawJson(List<String> hashes) {
        return objectMapper.writeValueAsString(hashes);
    }
}
