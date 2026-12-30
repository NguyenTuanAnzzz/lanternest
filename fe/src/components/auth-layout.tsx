import Image from "next/image";
import Link from "next/link";

/* Khung chung cho đăng ký, sau này dùng lại cho đăng nhập.
   Máy tính: form bên trái, mảng xanh bên phải, nhà gỗ đè lên mép.
   Điện thoại: mảng xanh ở trên, nhà gỗ đè lên mép dưới. */
export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip lg:grid lg:grid-cols-[minmax(0,1fr)_41%]">
      <div className="flex flex-col">
        <header className="relative h-40 rounded-bl-block-mobile bg-primary px-4 pt-6 sm:px-6 lg:h-auto lg:rounded-none lg:bg-transparent lg:px-12 lg:pt-8">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center focus-visible:outline-white lg:focus-visible:outline-primary-deep"
          >
            <Image src="/logo-white.svg" alt="Lanternest" width={163} height={36} className="h-9 w-auto lg:hidden" />
            <Image src="/logo.svg" alt="Lanternest" width={181} height={40} className="hidden h-10 w-auto lg:block" />
          </Link>
        </header>

        <main className="mx-auto w-full max-w-[448px] px-4 pb-12 pt-24 sm:px-6 lg:my-auto lg:ml-[max(48px,calc(50%-280px))] lg:px-0 lg:py-16">
          {children}
        </main>
      </div>

      <div className="pointer-events-none absolute right-4 top-14 w-44 sm:right-6 lg:static lg:w-auto lg:rounded-bl-block lg:bg-primary">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-dvh lg:items-center">
          <Image
            src="/nha-go-da-lat.webp"
            alt="Nhà gỗ mái dốc sáng đèn giữa rừng thông"
            width={809}
            height={737}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 44vw, 176px"
            className="h-auto w-full drop-shadow-[0_12px_16px_rgba(18,51,42,0.28)] lg:-ml-[14%] lg:w-[104%] lg:max-w-none"
          />
        </div>
      </div>
    </div>
  );
}
