ALTER TABLE user_profiles
    ADD COLUMN date_of_birth date,
    ADD COLUMN phone         varchar(15);

CREATE UNIQUE INDEX ux_user_profiles_phone ON user_profiles (phone);