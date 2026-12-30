/* Lỗi chung của cả form, ví dụ mất mạng hoặc server từ chối. */
export function FormError({ message }: { message?: string }) {
  return (
    <div role="alert" className="empty:-mb-5">
      {message && (
        <p className="rounded-input border border-error px-4 py-3 text-error">{message}</p>
      )}
    </div>
  );
}
