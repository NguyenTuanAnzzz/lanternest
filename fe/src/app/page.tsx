import Image from "next/image";
import Link from "next/link";
import { Carousel } from "./carousel";
import { VietnamMap } from "./vietnam-map";

/* Trang chủ, bản chỉ có phần nhìn. Chữ và nhà mẫu viết thẳng trong trang,
   các thẻ giống nhau để lặp lại, chờ tách thành component. */
export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      {/* Mảng xanh làm biển cho bản đồ: điện thoại nằm trên cùng, máy tính nằm bên phải */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[532px] rounded-bl-block-mobile bg-primary sm:h-[596px] lg:left-auto lg:h-[calc(min(551px,43.6vw)+156px)] lg:w-[max(41%,calc(50%-107px))] lg:rounded-bl-block"
      />

      <header className="relative mx-auto w-full max-w-[1248px] px-4 sm:px-6 flex items-center gap-10 pt-4 lg:pt-7">
        <Link href="/" className="inline-flex min-h-11 items-center focus-visible:outline-white lg:focus-visible:outline-primary-deep">
          <Image src="/logo-white.svg" alt="Lanternest" width={163} height={36} className="h-9 w-auto lg:hidden" />
          <Image src="/logo.svg" alt="Lanternest" width={181} height={40} className="hidden h-10 w-auto lg:block" />
        </Link>
        <nav aria-label="Chính" className="hidden gap-7 font-semibold xl:flex">
          <a href="#diem-den" className="inline-flex min-h-11 items-center hover:text-primary-deep hover:underline hover:underline-offset-4">
            Điểm đến
          </a>
          <a href="#nha-goi-y" className="inline-flex min-h-11 items-center hover:text-primary-deep hover:underline hover:underline-offset-4">
            Nhà gợi ý
          </a>
          <a href="#huy-va-hoan-tien" className="inline-flex min-h-11 items-center hover:text-primary-deep hover:underline hover:underline-offset-4">
            Hủy và hoàn tiền
          </a>
          <a href="#cho-thue-nha" className="inline-flex min-h-11 items-center hover:text-primary-deep hover:underline hover:underline-offset-4">
            Cho thuê nhà
          </a>
        </nav>
        {/* TODO(you): đã đăng nhập thì thay nút này bằng tên khách và nút đăng xuất */}
        <Link
          href="/login"
          className="ml-auto inline-flex min-h-11 items-center rounded-full bg-white px-6 font-semibold text-primary-deep hover:bg-primary-tint focus-visible:outline-white active:translate-y-px"
        >
          Đăng nhập
        </Link>
      </header>

      <main className="relative">
        {/* 1. Mở đầu và ô tìm nhà */}
        <section className="mx-auto w-full max-w-[1248px] px-4 sm:px-6">
          <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
            <div className="pt-14 lg:py-14">
              <h1 className="text-balance text-4xl font-bold leading-[1.2] text-heading lg:text-[clamp(44px,4.5vw,64px)]">
                Tìm tổ ấm cho chuyến đi sắp tới
              </h1>
              <p className="mt-4 max-w-[400px] text-ink-muted lg:mt-6 lg:text-lg">
                Chọn nhà trên bản đồ, đặt theo đêm, trả tiền bằng QR và nhắn thẳng cho chủ nhà.
              </p>
            </div>
            <div className="order-first pt-2 lg:order-none">
              <VietnamMap />
            </div>
          </div>

          {/* Bấm Tìm nhà thì trang nhảy xuống mục Nhà gợi ý.
              TODO(you): lọc nhà theo những gì khách nhập, khi có trang /search */}
          <form
            action="/#nha-goi-y"
            className="mt-8 flex items-center rounded-full bg-white p-1.5 shadow-float lg:mt-3 lg:p-3"
          >
            <div className="min-w-0 flex-1 px-5">
              <label htmlFor="noi" className="block text-sm leading-normal text-ink-muted">Điểm đến</label>
              <select id="noi" name="noi" className="-ml-1 h-7 w-full min-w-0 bg-transparent font-semibold text-ink">
                <option>Đà Lạt</option>
                <option>Hội An</option>
                <option>Huế</option>
                <option>Phú Quốc</option>
                <option>Hà Nội</option>
                <option>TP. Hồ Chí Minh</option>
                <option>Sa Pa</option>
                <option>Hạ Long</option>
              </select>
            </div>
            <div className="hidden min-w-0 flex-1 border-l border-hairline px-5 lg:block">
              <label htmlFor="nhan" className="block text-sm leading-normal text-ink-muted">Nhận phòng</label>
              <input id="nhan" name="nhan" type="date" className="h-7 w-full min-w-0 bg-transparent font-semibold text-ink" />
            </div>
            <div className="hidden min-w-0 flex-1 border-l border-hairline px-5 lg:block">
              <label htmlFor="tra" className="block text-sm leading-normal text-ink-muted">Trả phòng</label>
              <input id="tra" name="tra" type="date" className="h-7 w-full min-w-0 bg-transparent font-semibold text-ink" />
            </div>
            <div className="hidden w-36 border-l border-hairline px-5 lg:block">
              <label htmlFor="khach" className="block text-sm leading-normal text-ink-muted">Số khách</label>
              <input id="khach" name="khach" type="number" min={1} defaultValue={2} className="h-7 w-full min-w-0 bg-transparent font-semibold text-ink" />
            </div>
            <button
              type="submit"
              className="flex h-14 shrink-0 items-center rounded-full bg-accent font-semibold text-ink hover:bg-accent-hover active:translate-y-px lg:gap-3.5 lg:p-1 lg:pr-7"
            >
              <span className="grid size-14 place-items-center rounded-full lg:size-12 lg:bg-ink lg:text-white">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M16.5 16.5 21 21" />
                </svg>
              </span>
              <span className="sr-only lg:not-sr-only">Tìm nhà</span>
            </button>
          </form>
        </section>

        {/* 2. Điểm đến: dải thẻ tự chuyển. Máy tính thấy 4 thẻ, máy tính bảng 2 thẻ, điện thoại vuốt được */}
        <section id="diem-den" className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 pt-16 lg:pt-[104px]">
          <h2 className="reveal text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">Điểm đến nổi bật</h2>
          <Carousel label="Điểm đến nổi bật" className="mt-6 pb-4 pt-12 lg:mt-12">
            <a
              href="#nha-goi-y"
              className="flex w-[220px] shrink-0 snap-start flex-col items-center rounded-card bg-tint-green px-4 pb-7 text-center hover:underline hover:underline-offset-4 active:translate-y-px sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <Image
                src="/nha-go-da-lat.webp"
                alt=""
                width={809}
                height={737}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 190px"
                className="-mt-12 aspect-[6/5] w-full object-contain object-bottom"
              />
              <h3 className="mt-5 text-2xl font-bold leading-[1.3]">Đà Lạt</h3>
              <p className="mt-1">Nhà gỗ giữa rừng thông</p>
            </a>

            <a
              href="#nha-goi-y"
              className="flex w-[220px] shrink-0 snap-start flex-col items-center rounded-card bg-tint-yellow px-4 pb-7 text-center hover:underline hover:underline-offset-4 active:translate-y-px sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <Image
                src="/home/nha-pho-hoi-an.webp"
                alt=""
                width={786}
                height={674}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 190px"
                className="-mt-12 aspect-[6/5] w-full object-contain object-bottom"
              />
              <h3 className="mt-5 text-2xl font-bold leading-[1.3]">Hội An</h3>
              <p className="mt-1">Nhà phố mái ngói, đèn lồng</p>
            </a>

            <a
              href="#nha-goi-y"
              className="flex w-[220px] shrink-0 snap-start flex-col items-center rounded-card bg-tint-pink px-4 pb-7 text-center hover:underline hover:underline-offset-4 active:translate-y-px sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <Image
                src="/home/nha-vuon-hue.webp"
                alt=""
                width={880}
                height={640}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 190px"
                className="-mt-12 aspect-[6/5] w-full object-contain object-bottom"
              />
              <h3 className="mt-5 text-2xl font-bold leading-[1.3]">Huế</h3>
              <p className="mt-1">Nhà vườn có ao sen</p>
            </a>

            <a
              href="#nha-goi-y"
              className="flex w-[220px] shrink-0 snap-start flex-col items-center rounded-card bg-tint-blue px-4 pb-7 text-center hover:underline hover:underline-offset-4 active:translate-y-px sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <Image
                src="/home/nha-san-phu-quoc.webp"
                alt=""
                width={786}
                height={766}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 190px"
                className="-mt-12 aspect-[6/5] w-full object-contain object-bottom"
              />
              <h3 className="mt-5 text-2xl font-bold leading-[1.3]">Phú Quốc</h3>
              <p className="mt-1">Nhà sàn trên biển</p>
            </a>
          </Carousel>
        </section>

        {/* 3. Nhà gợi ý */}
        <section id="nha-goi-y" className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 pt-12 lg:pt-[104px]">
          <h2 className="reveal text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">Nhà gợi ý cho bạn</h2>
          <p className="reveal mt-3 text-ink-muted">Đây là nhà mẫu để xem giao diện, chưa đặt được.</p>
          {/* TODO(you): lấy nhà từ API, và bọc mỗi thẻ bằng Link khi có trang /homes/[slug] */}
          <Carousel label="Nhà gợi ý cho bạn" className="mt-8 pb-2 pt-1">
            <article className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Image
                src="/home/anh-nha-go-doi-thong.webp"
                alt="Nhà gỗ Đồi Thông"
                width={1360}
                height={850}
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 85vw"
                className="aspect-[4/3] w-full rounded-card object-cover"
              />
              <h3 className="mt-5 text-lg font-semibold leading-[1.4]">Nhà gỗ Đồi Thông</h3>
              <p className="mt-1 text-sm leading-normal text-ink-muted">Phường 3, Đà Lạt</p>
              <p className="mt-3 text-xl font-semibold leading-[1.4]">
                800.000 ₫ <span className="text-base font-normal text-ink-muted">/ đêm</span>
              </p>
            </article>

            <article className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Image
                src="/home/anh-nha-pho-hoa-giay.webp"
                alt="Nhà phố Hoa Giấy"
                width={850}
                height={638}
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 85vw"
                className="aspect-[4/3] w-full rounded-card object-cover"
              />
              <h3 className="mt-5 text-lg font-semibold leading-[1.4]">Nhà phố Hoa Giấy</h3>
              <p className="mt-1 text-sm leading-normal text-ink-muted">Cẩm Phô, Hội An</p>
              <p className="mt-3 text-xl font-semibold leading-[1.4]">
                950.000 ₫ <span className="text-base font-normal text-ink-muted">/ đêm</span>
              </p>
            </article>

            <article className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Image
                src="/home/anh-nha-san-bai-ong.webp"
                alt="Nhà sàn Bãi Ông"
                width={850}
                height={638}
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 85vw"
                className="aspect-[4/3] w-full rounded-card object-cover"
              />
              <h3 className="mt-5 text-lg font-semibold leading-[1.4]">Nhà sàn Bãi Ông</h3>
              <p className="mt-1 text-sm leading-normal text-ink-muted">Cửa Dương, Phú Quốc</p>
              <p className="mt-3 text-xl font-semibold leading-[1.4]">
                1.250.000 ₫ <span className="text-base font-normal text-ink-muted">/ đêm</span>
              </p>
            </article>
          </Carousel>
        </section>

        {/* 4. Hủy và hoàn tiền: số liệu theo mục Chính sách hủy trong spec */}
        <section
          id="huy-va-hoan-tien"
          className="reveal-row mx-auto w-full max-w-[1248px] px-4 sm:px-6 grid grid-cols-1 gap-8 pt-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:pt-[120px]"
        >
          <div>
            <h2 className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">Hủy đơn thì được hoàn bao nhiêu?</h2>
            <p className="mt-4 text-ink-muted">
              Mỗi nhà theo một trong ba chính sách, do chủ nhà chọn. Bạn xem được chính sách đó trước khi đặt.
            </p>
          </div>
          <div>
            <table className="w-full text-left text-sm sm:text-base">
              <caption className="pb-4 text-left text-sm text-ink-muted">
                Thời gian còn lại trước giờ nhận phòng, thường là 14:00
              </caption>
              <thead className="text-primary-deep">
                <tr>
                  <th scope="col" className="pb-4 pr-3 font-semibold">Chính sách</th>
                  <th scope="col" className="pb-4 pr-3 font-semibold">Hoàn 100%</th>
                  <th scope="col" className="pb-4 pr-3 font-semibold">Hoàn 50%</th>
                  <th scope="col" className="pb-4 font-semibold">Không hoàn</th>
                </tr>
              </thead>
              <tbody>
              <tr className="border-t border-hairline">
                <th scope="row" className="py-5 align-top pr-3 font-semibold">Linh hoạt</th>
                <td className="py-5 align-top pr-3">Từ 24 giờ</td>
                <td className="py-5 align-top pr-3">Không áp dụng</td>
                <td className="py-5 align-top">Dưới 24 giờ</td>
              </tr>
              <tr className="border-t border-hairline">
                <th scope="row" className="py-5 align-top pr-3 font-semibold">Vừa</th>
                <td className="py-5 align-top pr-3">Từ 5 ngày</td>
                <td className="py-5 align-top pr-3">Từ 24 giờ đến dưới 5 ngày</td>
                <td className="py-5 align-top">Dưới 24 giờ</td>
              </tr>
              <tr className="border-t border-hairline">
                <th scope="row" className="py-5 align-top pr-3 font-semibold">Nghiêm ngặt</th>
                <td className="py-5 align-top pr-3">Từ 14 ngày</td>
                <td className="py-5 align-top pr-3">Từ 7 đến dưới 14 ngày</td>
                <td className="py-5 align-top">Dưới 7 ngày</td>
              </tr>
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-normal text-ink-muted">
              Mức hoàn tính trên tiền các đêm. Phí dọn luôn được hoàn đủ nếu bạn chưa nhận phòng. Phí dịch vụ chỉ hoàn khi đơn được hoàn 100%.
            </p>
          </div>
        </section>

        {/* 5. Lời mời cho chủ nhà */}
        <section
          id="cho-thue-nha"
          className="reveal-row mx-auto w-full max-w-[1248px] px-4 sm:px-6 grid grid-cols-1 items-center gap-8 pb-16 pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-[120px] lg:pt-[120px]"
        >
          <Image
            src="/home/nha-vuon-hue.webp"
            alt="Nhà vườn mái ngói có ao sen và hàng cau"
            width={880}
            height={640}
            sizes="(min-width: 1024px) 660px, 100vw"
            className="h-auto w-full"
          />
          <div>
            <h2 className="text-[28px] font-bold leading-tight text-heading lg:text-4xl lg:leading-tight">Bạn có nhà muốn cho thuê?</h2>
            <p className="mt-4 text-ink-muted">
              Bạn đặt giá riêng cho ngày thường, cuối tuần và ngày lễ, khóa những đêm không cho thuê, và chọn chính sách hủy cho nhà mình.
            </p>
            <p className="mt-4 text-ink-muted">
              Phần đăng nhà đang được xây. Bạn tạo tài khoản trước, khi mở sẽ gửi yêu cầu làm chủ nhà.
            </p>
            <Link
              href="/register"
              className="mt-8 inline-flex min-h-12 items-center rounded-full border border-primary-deep bg-white px-7 font-semibold text-primary-deep hover:bg-primary-tint active:translate-y-px"
            >
              Tạo tài khoản
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-primary-deep text-white">
        <div className="mx-auto w-full max-w-[1248px] px-4 sm:px-6 flex flex-wrap items-center justify-between gap-6 py-12">
          <Image src="/logo-white.svg" alt="Lanternest" width={163} height={36} className="h-9 w-auto" />
          <p>Đặt nhà ở ngắn ngày tại Việt Nam.</p>
        </div>
      </footer>
    </div>
  );
}
