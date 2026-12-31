package com.lanternest.identity_svc.repository;

import com.lanternest.identity_svc.entity.UserProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserProfileRepository extends JpaRepository<UserProfile, UUID> {
    Optional<UserProfile> findByUserId(UUID userId);

    boolean existsByPhoneAndUserIdNot(String phone, UUID userId);
}