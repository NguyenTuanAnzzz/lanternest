import Link from "next/link";
import { FormError } from "@/components/form-error";
import { PrimaryButton } from "@/components/primary-button";
import { TextField } from "@/components/text-field";

export type Profile = {
    fullName: string;
    dateOfBirth: string | null;
    phone: string | null;
    completed: boolean;
};

export type FieldErrors = {
    fullName?: string;
    dateOfBirth?: string;
    phone?: string;
};

export type ProfileFormProps = {
    profile: Profile;
    onSubmit: React.SubmitEventHandler<HTMLFormElement>;
    pending?: boolean;
    error?: string;
    fieldErrors?: FieldErrors;
};

export function ProfileForm({ profile, onSubmit, pending, error, fieldErrors }: ProfileFormProps) {
    return (
        <>
            <h1 className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">
                {profile.completed ? "Hồ sơ của bạn" : "Hoàn tất hồ sơ"}
            </h1>
            <p className="mt-3 text-ink-muted">Bạn cần khai đủ ba mục này trước khi đặt nhà.</p>

            <form method="post" onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
                <FormError message={error} />
                <TextField
                    label="Họ và tên thật"
                    name="fullName"
                    autoComplete="name"
                    maxLength={100}
                    required
                    defaultValue={profile.fullName}
                    hint="Chủ nhà dùng tên này để đón bạn"
                    error={fieldErrors?.fullName}
                />
                <TextField
                    label="Ngày sinh"
                    name="dateOfBirth"
                    type="date"
                    autoComplete="bday"
                    required
                    defaultValue={profile.dateOfBirth ?? ""}
                    hint="Người đặt nhà phải đủ 18 tuổi"
                    error={fieldErrors?.dateOfBirth}
                />
                <TextField
                    label="Số điện thoại"
                    name="phone"
                    type="tel"
                    placeholder="Ví dụ: 0912345678"
                    autoComplete="tel-national"
                    maxLength={10}
                    required
                    defaultValue={profile.phone ?? ""}
                    hint="Để liên lạc về chuyến đi của bạn"
                    error={fieldErrors?.phone}
                />
                <div className="mt-3">
                    <PrimaryButton pending={pending} pendingText="Đang lưu" icon={<CheckIcon />}>
                        Lưu hồ sơ
                    </PrimaryButton>
                </div>
            </form>

            {!profile.completed && (
                <Link
                    href="/"
                    className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary-deep underline underline-offset-4 hover:text-primary-deep-hover hover:decoration-2"
                >
                    Để sau, xem nhà trước
                </Link>
            )}
        </>
    );
}

function CheckIcon() {
    return (
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l5 5L19.5 7" />
        </svg>
    );
}
