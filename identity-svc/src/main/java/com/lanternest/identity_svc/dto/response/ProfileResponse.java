package com.lanternest.identity_svc.dto.response;

import com.lanternest.identity_svc.entity.UserProfile;
import java.time.LocalDate;

public record ProfileResponse(
        String fullName, LocalDate dateOfBirth, String phone, boolean completed
) {
    public static ProfileResponse from(UserProfile p) {
        boolean completed = p.getDateOfBirth() != null && p.getPhone() != null;
        return new ProfileResponse(p.getFullName(), p.getDateOfBirth(), p.getPhone(), completed);
    }
}