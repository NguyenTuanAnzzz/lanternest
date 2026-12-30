type PrimaryButtonProps = {
  icon: React.ReactNode;
  children: React.ReactNode;
  pending?: boolean;
  pendingText?: string;
};

/* Nút vàng, mỗi màn hình chỉ có một. pending bật thì nút khóa lại và đổi chữ. */
export function PrimaryButton({ icon, children, pending = false, pendingText }: PrimaryButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-14 w-full items-center rounded-full bg-accent p-1 pr-[52px] font-semibold text-ink enabled:hover:bg-accent-hover enabled:active:translate-y-px disabled:bg-hairline"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white">{icon}</span>
      <span className="flex-1 text-center">{pending ? pendingText : children}</span>
    </button>
  );
}
