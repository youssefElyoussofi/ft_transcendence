package com.ft_transcendence.backend.entities;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "gamification_badges")
public class GamificationBadge {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "badge_display_name")
    private String badgeDisplayName;

    @Column(name = "badge_image_web_link")
    private String badgeImageWebLink;

    @Column(name = "donations_required_to_unlock_badge")
    private int donationsRequiredToUnlockBadge;
}
