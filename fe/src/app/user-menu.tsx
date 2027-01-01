"use client";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "./contexts/auth-context";

const pill =
  "inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-white px-4 font-semibold text-primary-deep hover:bg-primary-tint focus-visible:outline-white active:translate-y-px sm:px-6 disabled:text-ink-muted";

/* Góc phải thanh menu: nút Đăng nhập, hoặc tên khách và nút Đăng xuất. */
export function UserMenu() {
  const { user, logout } = useAuth();
  const [pending, setPending] = useState(false);

  async function handleLogout() {
    setPending(true);
    if (await logout()) {
      toast.success("Đã đăng xuất");
    } else {
      toast.error("Chưa đăng xuất được. Bạn thử lại nhé.");
    }
    setPending(false);
  }

  if (user === undefined) {
    return <div className="ml-auto min-h-11" />;
  }
  if (user === null) {
    return (
      <Link href="/login" className={`ml-auto ${pill}`}>
        Đăng nhập
      </Link>
    );
  }
  return (
    <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
      <Link href="/profile" className={pill}>
        {/* Điện thoại chật nên chỉ hiện chữ cái đầu của tên */}
        <span aria-hidden="true" className="sm:hidden">{user.fullName.trim().split(" ").at(-1)?.charAt(0)}</span>
        <span className="sr-only sm:not-sr-only sm:max-w-40 sm:truncate">{user.fullName}</span>
      </Link>
      <button type="button" onClick={handleLogout} disabled={pending} className={pill}>
        {pending ? "Đang thoát" : "Đăng xuất"}
      </button>
    </div>
  );
}
