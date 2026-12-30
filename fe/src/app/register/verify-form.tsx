import { FormError } from "@/components/form-error";
import { PrimaryButton } from "@/components/primary-button";
import { TextField } from "@/components/text-field";

type VerifyFormProps = {
  email: string;
  onSubmit?: React.SubmitEventHandler<HTMLFormElement>;
  onChangeEmail?: () => void;
  pending?: boolean;
  error?: string;
  codeError?: string;
  onResend?: () => void;
  secondsLeft?: number;
};

/* Chỉ có phần nhìn. Dữ liệu và xử lý nằm ở sign-up.tsx.
   TODO(you): khi backend có API gửi lại mã thì thêm nút "Gửi lại mã" ở đây. */
export function VerifyForm({ email, onSubmit, onChangeEmail, pending, error, codeError, onResend, secondsLeft = 0 }: VerifyFormProps) {
  return (
    <>
      <h1 className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">
        Nhập mã xác minh
      </h1>
      <p className="mt-3 text-ink-muted">
        Mã có hạn 10 phút và đã được gửi đến:
        <strong className="block font-semibold text-ink wrap-anywhere">{email}</strong>
      </p>

      <form method="post" onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
        <FormError message={error} />
        <TextField
          label="Mã xác minh"
          name="code"
          placeholder="Ví dụ: K7M2QX"
          autoComplete="one-time-code"
          autoCapitalize="characters"
          spellCheck={false}
          pattern="[A-Za-z0-9]{6}"
          title="Mã gồm 6 chữ và số"
          maxLength={6}
          required
          hint="6 chữ và số, gõ chữ thường cũng được"
          error={codeError}
          className="h-14 text-2xl font-semibold uppercase placeholder:text-base"
        />
        <div className="mt-3">
          <PrimaryButton pending={pending} pendingText="Đang kiểm tra" icon={<CheckIcon />}>
            Xác minh email
          </PrimaryButton>
        </div>
      </form>

      <p className="mt-6 text-ink-muted">Chưa thấy email? Bạn xem cả mục thư rác nhé.</p>
      {onResend && (
        <button
          type="button"
          onClick={onResend}
          disabled={secondsLeft > 0}
          className="mr-6 mt-1 min-h-11 font-semibold text-primary-deep underline underline-offset-4 hover:text-primary-deep-hover hover:decoration-2 active:text-ink disabled:cursor-not-allowed disabled:text-ink-muted disabled:no-underline"
        >
          {secondsLeft > 0 ? `Gửi lại mã sau ${secondsLeft} giây` : "Gửi lại mã"}
        </button>
      )}
      {onChangeEmail && (
        <button
          type="button"
          onClick={onChangeEmail}
          className="mt-1 min-h-11 font-semibold text-primary-deep underline underline-offset-4 hover:text-primary-deep-hover hover:decoration-2 active:text-ink"
        >
          Đổi email khác
        </button>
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
