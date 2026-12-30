package com.lanternest.identity_svc.service;

import com.lanternest.identity_svc.entity.User;
import com.lanternest.identity_svc.repository.UserRoleRepository;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

@Service
public class TokenService {
    private final JwtEncoder jwtEncoder;
    private final UserRoleRepository userRoleRepository;

    public TokenService(JwtEncoder jwtEncoder, UserRoleRepository userRoleRepository) {
        this.jwtEncoder = jwtEncoder;
        this.userRoleRepository = userRoleRepository;
    }

    public String createAccessToken(User user) {
        Instant now = Instant.now();
        List<String> roles = userRoleRepository
                .findByUserIdAndDeletedAtIsNull(user.getId())
                .stream().map(r -> r.getRole().name()).toList();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(user.getId().toString())
                .claim("roles", roles)
                .issuedAt(now)
                .expiresAt(now.plus(Duration.ofMinutes(15)))   // spec: 15 phút
                .build();
        return jwtEncoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
    }
}