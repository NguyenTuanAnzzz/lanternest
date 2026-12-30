import { FormError } from "@/components/form-error";
import { PrimaryButton } from "@/components/primary-button";
import { TextField } from "@/components/text-field";

type RegisterFormProps = {
  onSubmit?: React.SubmitEventHandler<HTMLFormElement>;
  pending?: boolean;
  error?: string;
  fieldErrors?: { fullName?: string; email?: string; password?: string; confirmPassword?: string };
};

/* Chỉ có phần nhìn. Dữ liệu và xử lý nằm ở sign-up.tsx. */
export function RegisterForm({ onSubmit, pending, error, fieldErrors }: RegisterFormProps) {
  return (
    <>
      <h1 className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">
        Tạo tài khoản
      </h1>
      <p className="mt-3 text-ink-muted">Bạn dùng một tài khoản để đặt nhà và nhắn cho chủ nhà.</p>

      {/* method="post" để mật khẩu không bao giờ lọt lên thanh địa chỉ */}
      <form method="post" onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
        <FormError message={error} />
        <TextField
          label="Họ và tên"
          name="fullName"
          placeholder="Ví dụ: Nguyễn Thị Lan"
          autoComplete="name"
          maxLength={100}
          required
          error={fieldErrors?.fullName}
        />
        <TextField
          label="Email"
          name="email"
          placeholder="Ví dụ: lan@example.com"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          error={fieldErrors?.email}
        />
        <TextField
          label="Mật khẩu"
          name="password"
          placeholder="Đặt mật khẩu"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          hint="Từ 8 đến 72 ký tự"
          error={fieldErrors?.password}
        />
        <TextField
          label="Nhập lại mật khẩu"
          name="confirmPassword"
          placeholder="Gõ lại mật khẩu ở trên"
          type="password"
          autoComplete="new-password"
          maxLength={72}
          required
          error={fieldErrors?.confirmPassword}
        />
        <div className="mt-3">
          <PrimaryButton pending={pending} pendingText="Đang gửi mã" icon={<EnvelopeIcon />}>
            Đăng ký
          </PrimaryButton>
        </div>
      </form>
    </>
  );
}

function EnvelopeIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M3 5h18v14H3z" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}
