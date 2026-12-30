package com.lanternest.identity_svc.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginRequest(
        @NotBlank(message = "Bạn nhập email nhé")
        @Email(message = "Email chưa đúng")
        String email,

        @NotBlank(message = "Bạn nhập mật khẩu nhé")
        String password
) {
}
