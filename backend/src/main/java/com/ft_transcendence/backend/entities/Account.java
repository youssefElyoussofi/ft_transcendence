package com.ft_transcendence.backend.entities;


import com.ft_transcendence.backend.converters.AuthProviderConverter;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.security.AuthProvider;
import java.time.Instant;
import java.util.UUID;

@Setter
@Getter
@Entity
@Table(name = "accounts")
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Convert(converter = AuthProviderConverter.class)
    @Column(name="provider")
    private AuthProvider provider;

    @Column(name = "provider_account_id")
    private String providerAccountId;

    @Column(name="type")
    private String type = "oauth";

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;
}