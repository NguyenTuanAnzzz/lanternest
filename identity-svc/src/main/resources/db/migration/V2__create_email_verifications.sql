CREATE TABLE email_verifications (
                     id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
                     email         varchar(254) NOT NULL,
                     full_name     varchar(100) NOT NULL,
                     password_hash varchar(255) NOT NULL,
                     code_hash     varchar(255) NOT NULL,
                     attempts      integer      NOT NULL DEFAULT 0,
                     expires_at    timestamptz  NOT NULL,
                     used_at       timestamptz,
                     revoked_at    timestamptz,
                     created_at    timestamptz  NOT NULL DEFAULT now()
);

CREATE INDEX ix_email_verifications_email
    ON email_verifications (lower(email), created_at);