package com.lanternest.identity_svc.controller;

import com.lanternest.identity_svc.dto.request.LoginRequest;
import com.lanternest.identity_svc.dto.request.RegisterRequest;
import com.lanternest.identity_svc.dto.request.ResendCodeRequest;
import com.lanternest.identity_svc.dto.request.VerifyEmailRequest;
import com.lanternest.identity_svc.entity.User;
import com.lanternest.identity_svc.service.AuthService;
import com.lanternest.identity_svc.service.RefreshTokenService;
import com.lanternest.identity_svc.service.RegistrationService;
import com.lanternest.identity_svc.service.TokenService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.Instant;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final RegistrationService registrationService;
    private final AuthService authService;
    private final TokenService tokenService;
    private final RefreshTokenService refreshTokenService;

    public AuthController(RegistrationService registrationService, AuthService authService, TokenService tokenService, RefreshTokenService refreshTokenService) {
        this.registrationService = registrationService;
        this.authService = authService;
        this.tokenService = tokenService;
        this.refreshTokenService = refreshTokenService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody RegisterRequest request) {
        registrationService.register(request);
        return ResponseEntity
                .status(HttpStatus.ACCEPTED)
                .body("Đã nhận " + request.email());
    }

    @PostMapping("/verify-email")
    public ResponseEntity<String> verifyEmail(@Valid @RequestBody VerifyEmailRequest request) {
        return signIn(registrationService.verify(request), "Mã đúng");
    }

    @PostMapping("/resend-code")
    public ResponseEntity<String> resendCode(@Valid @RequestBody ResendCodeRequest request) {
        registrationService.resend(request);
        return ResponseEntity.ok("Đã gửi lại mã");
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@Valid @RequestBody LoginRequest request) {
        return signIn(authService.login(request), "Đăng nhập đúng");
    }

    // Tạo hai token rồi đặt vào cookie
    private ResponseEntity<String> signIn(User user, String message) {
        String token = refreshTokenService.create(user);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, accessCookie(user).toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie(token, Duration.ofDays(7)).toString())
                .body(message);
    }

    private ResponseCookie accessCookie(User user) {
        return ResponseCookie.from("access_token", tokenService.createAccessToken(user))
                .httpOnly(true).secure(false).sameSite("Lax")
                .path("/")
                .maxAge(Duration.ofMinutes(15))
                .build();
    }

    private ResponseCookie refreshCookie(String token, Duration maxAge) {
        return ResponseCookie.from("refresh_token", token)
                .httpOnly(true).secure(false).sameSite("Lax")
                .path("/api/auth")
                .maxAge(maxAge)
                .build();
    }

    @PostMapping("/refresh")
    public ResponseEntity<String> refresh(
            @CookieValue(name = "refresh_token", required = false) String oldToken) {
        if (oldToken == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Chưa đăng nhập");
        }
        RefreshTokenService.Rotated r = refreshTokenService.rotate(oldToken);
        Duration conLai = Duration.between(Instant.now(), r.expiresAt());
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, accessCookie(r.user()).toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie(r.token(), conLai).toString())
                .body("Đã làm mới");
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            @CookieValue(name = "refresh_token", required = false) String token) {
        if (token != null) {
            refreshTokenService.logout(token);
        }
        ResponseCookie xoaAccess = ResponseCookie.from("access_token", "")
                .httpOnly(true).secure(false).sameSite("Lax")
                .path("/").maxAge(0).build();
        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, xoaAccess.toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie("", Duration.ZERO).toString())
                .build();
    }

}
