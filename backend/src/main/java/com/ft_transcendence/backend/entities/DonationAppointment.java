package com.ft_transcendence.backend.entities;

import java.time.Instant;
import java.util.UUID;

import com.ft_transcendence.backend.enums.DonationAppointmentStatus;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Data;

@Setter
@Getter
@Entity
@Table(name = "donation_appointments", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "slot_id"})
})
public class DonationAppointment {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "center_id")
    private TransfusionCenter center;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "slot_id")
    private AppointmentSlot slot;

    @Column(name = "scheduled_date_and_time")
    private Instant scheduledDateAndTime;

    @Enumerated(EnumType.STRING)
    @Column(name = "current_donation_status")
    private DonationAppointmentStatus currentDonationStatus = DonationAppointmentStatus.PENDING_WAITING_FOR_DONOR;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "validated_by_user_id")
    private User validatedByUser;

    @Column(name = "validated_at")
    private Instant validatedAt;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    public boolean isPending() {
        return currentDonationStatus == DonationAppointmentStatus.PENDING_WAITING_FOR_DONOR;
    }
}
