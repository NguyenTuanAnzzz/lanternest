package com.lanternest.identity_svc.service;

import com.lanternest.identity_svc.dto.request.UpdateProfileRequest;
import com.lanternest.identity_svc.dto.response.ProfileResponse;
import com.lanternest.identity_svc.entity.UserProfile;
import com.lanternest.identity_svc.exception.AppException;
import com.lanternest.identity_svc.repository.UserProfileRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
public class ProfileService {
    private final UserProfileRepository userProfileRepository;

    public ProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    public ProfileResponse get(UUID userId){
        return ProfileResponse.from(find(userId));
    }


    private UserProfile find(UUID userId) {
        return userProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND,
                        "PROFILE_NOT_FOUND", "Không tìm thấy hồ sơ"));
    }

    public ProfileResponse update(UUID userId, UpdateProfileRequest request){
        UserProfile profile = find(userId);

        if(userProfileRepository.existsByPhoneAndUserIdNot(request.phone(), userId)){
            throw new AppException(HttpStatus.CONFLICT,
                    "PHONE_TAKEN", "Số điện thoại này đã có người dùng");
        }

        profile.setFullName(request.fullName().trim());
        profile.setDateOfBirth(request.dateOfBirth());
        profile.setPhone(request.phone());
        profile.setUpdatedAt(Instant.now());
        return ProfileResponse.from(userProfileRepository.save(profile));
    }
}
