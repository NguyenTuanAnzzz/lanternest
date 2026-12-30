package com.lanternest.identity_svc.repository;

import com.lanternest.identity_svc.entity.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface UserRoleRepository extends JpaRepository<UserRole, UUID> {

    List<UserRole> findByUserIdAndDeletedAtIsNull(UUID userId);

}