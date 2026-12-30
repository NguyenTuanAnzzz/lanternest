CREATE TABLE user_profiles (
                               id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
                               user_id    uuid         NOT NULL UNIQUE REFERENCES users(id) ON DELETE RESTRICT,
                               full_name  varchar(100) NOT NULL,
                               created_at timestamptz  NOT NULL DEFAULT now(),
                               updated_at timestamptz  NOT NULL DEFAULT now()
);