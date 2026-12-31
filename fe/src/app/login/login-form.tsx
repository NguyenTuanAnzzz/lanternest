import Link from "next/link";
import { FormError } from "@/components/form-error";
import { PrimaryButton } from "@/components/primary-button";
import { TextField } from "@/components/text-field";
 
type LoginFormProps = {
  onSubmit?: React.SubmitEventHandler<HTMLFormElement>;
  pending?: boolean;
  error?: string;
};
 
/* Chỉ có phần nhìn. Xử lý nằm ở sign-in.tsx. */
export function LoginForm({ onSubmit, pending, error }: LoginFormProps) {
  return (
    <>
      <h1 className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">
        Đăng nhập
      </h1>
      <p className="mt-3 text-ink-muted">Chào bạn quay lại Lanternest.</p>
 
      <form method="post" onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
        <FormError message={error} />
        <TextField
          label="Email"
          name="email"
          type="email"
          placeholder="Ví dụ: lan@example.com"
          autoComplete="email"
          required
        />
        <TextField
          label="Mật khẩu"
          name="password"
          type="password"
          placeholder="Nhập mật khẩu"
          autoComplete="current-password"
          required
        />
        <div className="mt-3">
          <PrimaryButton pending={pending} pendingText="Đang đăng nhập" icon={<ArrowIcon />}>
            Đăng nhập
          </PrimaryButton>
        </div>
      </form>
 
      <p className="mt-6 text-ink-muted">
        Chưa có tài khoản?{" "}
        <Link href="/register" className="font-semibold text-primary-deep underline underline-offset-4">
          Đăng ký
        </Link>
      </p>
    </>
  );
}
 
function ArrowIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
 