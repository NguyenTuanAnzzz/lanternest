package com.lanternest.identity_svc.dto.request;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record UpdateProfileRequest(
        @NotBlank(message = "Bạn nhập họ tên nhé")
        @Size(max = 100, message = "Họ tên tối đa 100 ký tự")
        String fullName,

        @NotNull(message = "Bạn chọn ngày sinh nhé")
        @Past(message = "Ngày sinh chưa đúng")
        LocalDate dateOfBirth,

        @NotBlank(message = "Bạn nhập số điện thoại nhé")
        @Pattern(regexp = "0[35789][0-9]{8}", message = "Số điện thoại gồm 10 số, ví dụ 0912345678")
        String phone
) {}