/* Phần nhìn trong lúc chờ lấy hồ sơ. Ba khung cao bằng ba ô thật để form hiện ra không bị giật. */
export function ProfileLoading() {
  return (
    <div role="status">
      <p className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">
        Đang tải hồ sơ
      </p>
      <p className="mt-3 text-ink-muted">Bạn chờ một chút nhé.</p>
      <div aria-hidden="true" className="mt-8 flex flex-col gap-5">
        <div>
          <div className="mb-2 h-6 w-32 rounded-input bg-hairline" />
          <div className="mb-[29px] h-12 rounded-input bg-hairline" />
        </div>
        <div>
          <div className="mb-2 h-6 w-24 rounded-input bg-hairline" />
          <div className="mb-[29px] h-12 rounded-input bg-hairline" />
        </div>
        <div>
          <div className="mb-2 h-6 w-32 rounded-input bg-hairline" />
          <div className="mb-[29px] h-12 rounded-input bg-hairline" />
        </div>
        <div className="mt-3 h-14 rounded-full bg-hairline" />
      </div>
      {/* Chừa chỗ cho link "Để sau" */}
      <div aria-hidden="true" className="mt-4 h-11" />
    </div>
  );
}
