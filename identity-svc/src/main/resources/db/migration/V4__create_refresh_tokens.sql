CREATE TABLE refresh_tokens (
                                id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
                                user_id    uuid        NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
                                session_id uuid        NOT NULL,
                                token_hash varchar(64) NOT NULL UNIQUE,
                                expires_at timestamptz NOT NULL,
                                revoked_at timestamptz,
                                created_at timestamptz NOT NULL DEFAULT now()
);