type TextFieldProps = React.ComponentProps<"input"> & {
  label: string;
  name: string;
  hint?: string;
  error?: string;
};

/* Ô nhập có nhãn ở trên, gợi ý và dòng báo lỗi ở dưới.
   Truyền error="..." thì viền chuyển đỏ và hiện dòng lỗi. */
export function TextField({ label, name, hint, error, className = "", ...inputProps }: TextFieldProps) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-semibold leading-normal">
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={`h-12 w-full rounded-input border border-border-input bg-white px-4 text-ink placeholder:font-normal placeholder:text-ink-muted placeholder:normal-case hover:border-ink focus-visible:border-primary-deep focus-visible:outline-1 focus-visible:-outline-offset-2 read-only:bg-primary-tint aria-invalid:border-2 aria-invalid:border-error ${className}`}
        {...inputProps}
      />
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-sm leading-normal text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm leading-normal text-error">
          {error}
        </p>
      )}
    </div>
  );
}
