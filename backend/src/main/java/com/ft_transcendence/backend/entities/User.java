package com.ft_transcendence.backend.entities;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import com.ft_transcendence.backend.converters.PreferredLocaleConverter;
import com.ft_transcendence.backend.enums.BloodType;
import com.ft_transcendence.backend.enums.PreferredLocale;
import com.ft_transcendence.backend.enums.SystemRole;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;



import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Setter
@Getter
@Entity 
@Table (name = "users")
@AllArgsConstructor
@NoArgsConstructor
public class User {
    @Id 
    @GeneratedValue(strategy=GenerationType.UUID)
    private UUID id;

    @Column (name="email")
    private String email;

    @Column(name="password")
    private String password;

    @Column(name="name")
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(name = "blood_type")
    private BloodType bloodType;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(name="city")
    private String city;

    @Enumerated(EnumType.STRING)
    @Column(name="role")
    private SystemRole role = SystemRole.DONOR_USER;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "two_factor_enabled")
    private boolean twoFactorEnabled = false;

    @Column(name = "two_factor_secret")
    private String twoFactorSecret;

    @Column(name = "backup_codes", columnDefinition = "TEXT")
    private String backupCodes;

    @Convert(converter = PreferredLocaleConverter.class)
    @Column(name = "preferred_locale")
    private PreferredLocale preferredLocale = PreferredLocale.FR;

    @Column(name = "last_donation_date")
    private Instant lastDonationDate;

    @Column(name = "donations_count")
    private int donationsCount = 0;

    @Column(name = "next_eligible_date")
    private Instant nextEligibleDate;

    @Column(name = "token_version", nullable = false)
    private int tokenVersion = 0;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;

    /** True when the 90-day cooldown has elapsed (or the donor has never donated). */
    public boolean isEligibleOnCooldown(Instant now) {
        return nextEligibleDate == null || !nextEligibleDate.isAfter(now);
    }

    /** Signs the user out everywhere: every session token issued so far stops working. */
    public void revokeSessions() {
        tokenVersion++;
    }

    /** Staff and admins may not use the application until they have turned 2FA on. */
    public boolean requiresTwoFactorEnrollment() {
        return role != SystemRole.DONOR_USER && !twoFactorEnabled;
    }
}
