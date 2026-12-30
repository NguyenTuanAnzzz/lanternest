package com.lanternest.identity_svc.service;

import com.lanternest.identity_svc.dto.request.RegisterRequest;
import com.lanternest.identity_svc.dto.request.ResendCodeRequest;
import com.lanternest.identity_svc.dto.request.VerifyEmailRequest;
import com.lanternest.identity_svc.entity.EmailVerification;
import com.lanternest.identity_svc.entity.User;
import com.lanternest.identity_svc.entity.UserProfile;
import com.lanternest.identity_svc.entity.UserRole;
import com.lanternest.identity_svc.enums.Role;
import com.lanternest.identity_svc.exception.AppException;
import com.lanternest.identity_svc.repository.EmailVerificationRepository;
import com.lanternest.identity_svc.repository.UserProfileRepository;
import com.lanternest.identity_svc.repository.UserRepository;
import com.lanternest.identity_svc.repository.UserRoleRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;

@Service
public class RegistrationService {
    private final EmailVerificationRepository emailVerificationRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom random = new SecureRandom();
    private final MailService mailService;
    private final UserProfileRepository userProfileRepository;
    private final UserRoleRepository userRoleRepository;
    private static final String CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    public RegistrationService(EmailVerificationRepository emailVerificationRepository, UserRepository userRepository, PasswordEncoder passwordEncoder, MailService mailService, UserProfileRepository userProfileRepository, UserRoleRepository userRoleRepository) {
        this.emailVerificationRepository = emailVerificationRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.mailService = mailService;
        this.userProfileRepository = userProfileRepository;
        this.userRoleRepository = userRoleRepository;
    }

    private String generateCode() {
        StringBuilder sb = new StringBuilder();
        for(int i = 0; i < 6; i++){
            sb.append(CHARS.charAt(random.nextInt(CHARS.length())));
        }
        return sb.toString();
    }


    public void register(RegisterRequest request) {
        if (userRepository.existsByEmailAndDeletedAtIsNull(request.email().toLowerCase())) {
            throw new AppException(HttpStatus.CONFLICT,
                    "EMAIL_TAKEN", "Email này đã có tài khoản");
        }

        String code = generateCode();

        EmailVerification v = new EmailVerification();
        v.setEmail(request.email().toLowerCase());
        v.setFullName(request.fullName());
        v.setPasswordHash(passwordEncoder.encode(request.password()));
        v.setCodeHash(passwordEncoder.encode(code));
        v.setExpiresAt(Instant.now().plus(Duration.ofMinutes(10)));

        emailVerificationRepository.save(v);
        mailService.sendCode(request.email(), code);
    }

    @Transactional(noRollbackFor = AppException.class)
    public User verify(VerifyEmailRequest request) {
        EmailVerification v = emailVerificationRepository
                .findFirstByEmailOrderByCreatedAtDesc(request.email().toLowerCase())
                .orElseThrow(() -> new AppException(HttpStatus.BAD_REQUEST,
                        "INVALID_CODE", "Mã không đúng hoặc đã hết hạn"));

        if(v.getUsedAt() != null || v.getRevokedAt() != null || v.getExpiresAt().isBefore(Instant.now())){
            throw new AppException(HttpStatus.BAD_REQUEST,
                    "INVALID_CODE", "Mã không đúng hoặc đã hết hạn");
        }

        if (!passwordEncoder.matches(request.code().toUpperCase(), v.getCodeHash())) {
            v.setAttempts(v.getAttempts() + 1);
            if (v.getAttempts() >= 5) {
                v.setRevokedAt(Instant.now());
            }
            emailVerificationRepository.save(v);
            throw new AppException(HttpStatus.BAD_REQUEST,
                    "INVALID_CODE", "Mã không đúng hoặc đã hết hạn");
        }

        if (userRepository.existsByEmailAndDeletedAtIsNull(v.getEmail())) {
            throw new AppException(HttpStatus.CONFLICT,
                    "EMAIL_TAKEN", "Email này đã có tài khoản");
        }

        v.setUsedAt(Instant.now());
        emailVerificationRepository.save(v);

        User user = new User();
        user.setEmail(v.getEmail());
        user.setPasswordHash(v.getPasswordHash());
        userRepository.save(user);

        UserRole userRole = new UserRole();
        userRole.setUserId(user.getId());
        userRole.setRole(Role.GUEST);
        userRoleRepository.save(userRole);

        UserProfile profile = new UserProfile();
        profile.setUserId(user.getId());
        profile.setFullName(v.getFullName());
        userProfileRepository.save(profile);

        return user;
    }

    // check time gui lai
    private void checkSendLimit (String email){
        Instant now = Instant.now();
        if(emailVerificationRepository.countByEmailAndCreatedAtAfter(email, now.minusSeconds(60)) > 0){
            throw new AppException(HttpStatus.TOO_MANY_REQUESTS,
                    "RESEND_TOO_SOON", "Bạn chờ 60 giây rồi gửi lại nhé");
        }
        if (emailVerificationRepository.countByEmailAndCreatedAtAfter(email, now.minus(Duration.ofHours(1))) >= 6) {
            throw new AppException(HttpStatus.TOO_MANY_REQUESTS,
                    "RESEND_LIMIT", "Bạn đã gửi quá nhiều lần. Bạn thử lại sau 1 giờ nhé");
        }
    }

    public void resend(ResendCodeRequest request){
        String email = request.email().toLowerCase();
        EmailVerification old = emailVerificationRepository.findFirstByEmailOrderByCreatedAtDesc(email)
                .filter(x -> x.getUsedAt() == null)
                .orElseThrow(() ->new AppException(HttpStatus.BAD_REQUEST,
                        "NO_PENDING_REGISTRATION", "Bạn đăng ký lại từ đầu nhé"));

        checkSendLimit(email);
        // huy ma cu
        if (old.getRevokedAt() == null) {
            old.setRevokedAt(Instant.now());
            emailVerificationRepository.save(old);
        }
        String code = generateCode();
        EmailVerification v = new EmailVerification();
        v.setEmail(email);
        v.setFullName(old.getFullName());
        v.setPasswordHash(old.getPasswordHash());
        v.setCodeHash(passwordEncoder.encode(code));
        v.setExpiresAt(Instant.now().plus(Duration.ofMinutes(10)));
        emailVerificationRepository.save(v);
        mailService.sendCode(email, code);
    }
}
