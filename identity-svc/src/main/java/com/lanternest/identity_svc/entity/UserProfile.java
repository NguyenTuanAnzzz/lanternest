package com.lanternest.identity_svc.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "user_profiles")
@Getter
@Setter
public class UserProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    private UUID userId;
    private String fullName;
    private Instant createdAt = Instant.now();
    private Instant updatedAt = Instant.now();
    private LocalDate dateOfBirth;
    private String phone;
}
