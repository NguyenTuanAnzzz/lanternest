package com.lanternest.identity_svc.entity;

import com.lanternest.identity_svc.enums.Role;
import com.lanternest.identity_svc.enums.UserStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "user_roles")
@Getter
@Setter
public class UserRole {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private UUID userId;
    @Enumerated(EnumType.STRING)
    private Role role;
    private Instant createdAt = Instant.now();
    private Instant deletedAt;
    private UUID deletedBy;
}