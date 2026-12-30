package com.lanternest.identity_svc.service;

import com.lanternest.identity_svc.dto.request.LoginRequest;
import com.lanternest.identity_svc.entity.User;
import com.lanternest.identity_svc.exception.AppException;
import com.lanternest.identity_svc.security.AppUserDetails;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final AuthenticationManager authenticationManager;

    public AuthService(AuthenticationManager authenticationManager) {
        this.authenticationManager = authenticationManager;
    }

    public User login(LoginRequest request) {
        try {
            Authentication auth = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.email(), request.password()));
            return ((AppUserDetails) auth.getPrincipal()).getUser();
        } catch (BadCredentialsException e) {
            throw new AppException(HttpStatus.UNAUTHORIZED,
                    "INVALID_CREDENTIALS", "Email hoặc mật khẩu không đúng");
        }
    }


}
