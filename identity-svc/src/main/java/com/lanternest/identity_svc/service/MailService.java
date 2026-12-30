package com.lanternest.identity_svc.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Service
public class MailService {

    private static final Logger log = LoggerFactory.getLogger(MailService.class);
    private final JavaMailSender mailSender;

    public MailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendCode(String email, String code) {
        try {
            // Đọc mẫu email trong resources/mail, rồi thay {{code}} bằng mã thật
            String html = new ClassPathResource("mail/verify-code.html")
                    .getContentAsString(StandardCharsets.UTF_8)
                    .replace("{{code}}", code);

            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom("no-reply@lanternest.local");
            helper.setTo(email);
            helper.setSubject("Mã xác minh Lanternest");

            String plain = "Mã của bạn là " + code + ", có hạn 10 phút.\n"
                    + "Nếu bạn không yêu cầu, hãy bỏ qua email này.";
            helper.setText(plain, html);
            // Tên "header" khớp với src="cid:header" trong file HTML, phải nằm sau setText
            helper.addInline("header", new ClassPathResource("mail/header.png"));

            mailSender.send(message);
        } catch (IOException | MessagingException | MailException e) {
            log.error("Gửi email xác minh thất bại", e);
        }
    }
}