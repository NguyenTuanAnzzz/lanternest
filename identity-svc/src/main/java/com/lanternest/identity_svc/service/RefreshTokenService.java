package com.lanternest.identity_svc.service;

import com.lanternest.identity_svc.entity.RefreshToken;
import com.lanternest.identity_svc.entity.User;
import com.lanternest.identity_svc.repository.RefreshTokenRepository;
import com.lanternest.identity_svc.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;


@Service
public class RefreshTokenService {
    private final RefreshTokenRepository refreshTokenRepository;
    private final UserRepository userRepository;
    private final SecureRandom random = new SecureRandom();

    public RefreshTokenService(RefreshTokenRepository refreshTokenRepository,
                               UserRepository userRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
        this.userRepository = userRepository;
    }

    public String create(User user) {
        String token = newToken();
        save(token, user, UUID.randomUUID(), Instant.now().plus(Duration.ofDays(7)));
        return token;
    }

    private String newToken() {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private void save(String token, User user, UUID sessionId, Instant expiresAt) {
        RefreshToken r = new RefreshToken();
        r.setUserId(user.getId());
        r.setSessionId(sessionId);
        r.setTokenHash(hash(token));
        r.setExpiresAt(expiresAt);
        refreshTokenRepository.save(r);
    }

    // Hàm băm, chép y vậy
    private String hash(String token) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    // Gói 3 thứ cần trả về cho controller
    public record Rotated(String token, User user, Instant expiresAt) {}

    @Transactional(noRollbackFor = ResponseStatusException.class)
    public Rotated rotate(String oldToken) {
        // 1. Tìm token cũ trong database
        RefreshToken old = refreshTokenRepository.findByTokenHash(hash(oldToken))
                .orElseThrow(this::unauthorized);

        // 2a. Token đã hủy mà còn dùng lại
        if (old.getRevokedAt() != null) {
            // Vừa đổi chưa tới 10 giây: chắc là hai tab cùng làm mới
            if (old.getRevokedAt().isAfter(Instant.now().minusSeconds(10))) {
                throw new ResponseStatusException(HttpStatus.CONFLICT, "Vui lòng thử lại");
            }
            // Quá 10 giây: coi như bị trộm, hủy cả phiên
            revokeSession(old.getSessionId());
            throw unauthorized();
        }
        // 2b. Hết hạn thì từ chối
        if (old.getExpiresAt().isBefore(Instant.now())) {
            throw unauthorized();
        }

        // 3. Tài khoản phải còn dùng được
        User user = userRepository.findById(old.getUserId())
                .filter(u -> u.getDeletedAt() == null)
                .orElseThrow(this::unauthorized);

        // 4. Hủy token cũ
        old.setRevokedAt(Instant.now());

        // 5. Tạo token mới, cùng phiên và cùng hạn với token cũ
        String token = newToken();
        save(token, user, old.getSessionId(), old.getExpiresAt());
        return new Rotated(token, user, old.getExpiresAt());
    }

    private ResponseStatusException unauthorized() {
        return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Phiên đăng nhập không hợp lệ");
    }

    @Transactional
    public void logout(String token) {
        refreshTokenRepository.findByTokenHash(hash(token))
                .ifPresent(r -> revokeSession(r.getSessionId()));
    }

    private void revokeSession(UUID sessionId) {
        refreshTokenRepository.findBySessionIdAndRevokedAtIsNull(sessionId)
                .forEach(r -> r.setRevokedAt(Instant.now()));
    }
}