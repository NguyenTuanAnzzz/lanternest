CREATE TABLE users (
                       id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
                       email         varchar(254) NOT NULL,
                       password_hash varchar(255),
                       status        varchar(20)  NOT NULL DEFAULT 'ACTIVE'
                           CHECK (status IN ('ACTIVE', 'BANNED')),
                       created_at    timestamptz  NOT NULL DEFAULT now(),
                       updated_at    timestamptz  NOT NULL DEFAULT now(),
                       deleted_at    timestamptz
);

CREATE UNIQUE INDEX ux_users_email
    ON users (lower(email))
    WHERE deleted_at IS NULL;

CREATE TABLE user_roles (
                            id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
                            user_id    uuid        NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
                            role       varchar(20) NOT NULL
                                CHECK (role IN ('GUEST', 'HOST', 'MODERATOR', 'ADMIN')),
                            created_at timestamptz NOT NULL DEFAULT now(),
                            deleted_at timestamptz,
                            deleted_by uuid
);

CREATE UNIQUE INDEX ux_user_roles
    ON user_roles (user_id, role)
    WHERE deleted_at IS NULL;