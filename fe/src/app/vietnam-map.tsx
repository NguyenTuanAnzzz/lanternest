import Image from "next/image";
import { COASTAL_ISLANDS, HOANG_SA, MAINLAND, PHU_QUOC, TRUONG_SA } from "./vietnam-shape";

const WIDTH = 560;
const HEIGHT = 660;

/* spot: vị trí thật trên bản đồ, riêng Phú Quốc chấm ngay phía trên đảo để không che đảo. house: tâm ngôi nhà, đặt lệch ra ngoài cho khỏi che đất liền. */
const places = [
  { name: "Sa Pa", image: "/home/nha-go-sa-pa.svg", spot: [75, 51], house: [44, 178] },
  { name: "Hà Nội", image: "/home/nha-ong-ha-noi.svg", spot: [152, 103], house: [264, 198] },
  { name: "Hạ Long", image: "/home/nha-noi-ha-long.svg", spot: [199, 106], house: [312, 62] },
  { name: "Huế", image: "/home/nha-vuon-hue.webp", spot: [219, 286], house: [112, 318] },
  { name: "Hội An", image: "/home/nha-pho-hoi-an.webp", spot: [247, 309], house: [342, 346] },
  { name: "Đà Lạt", image: "/nha-go-da-lat.webp", spot: [251, 466], house: [330, 508] },
  { name: "TP. Hồ Chí Minh", image: "/home/chung-cu-tp-ho-chi-minh.svg", spot: [185, 513], house: [246, 584] },
  { name: "Phú Quốc", image: "/home/nha-san-phu-quoc.webp", spot: [75, 517], house: [54, 430] },
];

const archipelagos = [
  { name: "Hoàng Sa", x: 386, y: 122 },
  { name: "Trường Sa", x: 404, y: 346 },
];

function percent(x: number, y: number) {
  return { left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` };
}

/* Bản đồ Việt Nam nằm trên mảng xanh, mảng xanh đóng vai biển.
   Chữ nằm ngoài SVG để không bị nhỏ theo bản đồ trên điện thoại. */
export function VietnamMap() {
  return (
    <figure className="mx-auto w-full max-w-[310px] sm:max-w-[380px] lg:mr-0 lg:max-w-[min(467px,37vw)]">
    <div
      role="img"
      aria-label="Bản đồ Việt Nam gồm đất liền, các đảo ven bờ, quần đảo Hoàng Sa và quần đảo Trường Sa. Có đánh dấu Sa Pa, Hà Nội, Hạ Long, Huế, Hội An, Đà Lạt, Thành phố Hồ Chí Minh và đảo Phú Quốc. Cờ Việt Nam cắm ở Hà Nội, Thành phố Hồ Chí Minh, Hoàng Sa và Trường Sa."
      className="relative aspect-[560/660] w-full"
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        {/* Bản sao màu đậm lệch xuống dưới cho đất liền có bề dày */}
        <path d={MAINLAND} transform="translate(0 9)" className="fill-primary-deep" />
        <path d={MAINLAND} strokeWidth="1.5" strokeLinejoin="round" className="fill-primary-tint stroke-primary-tint" />
        {/* Viền dày hơn đất liền một chút để đảo nhỏ vẫn nhìn ra hình */}
        <path d={PHU_QUOC} transform="translate(0 5)" strokeWidth="3" strokeLinejoin="round" className="fill-primary-deep stroke-primary-deep" />
        <path d={PHU_QUOC} strokeWidth="3" strokeLinejoin="round" className="fill-primary-tint stroke-primary-tint" />
        <g className="fill-primary-tint">
          {COASTAL_ISLANDS.map(([x, y]) => (
            <circle key={`${x},${y}`} cx={x} cy={y} r="3.5" />
          ))}
        </g>
        <g className="fill-white">
          {[...HOANG_SA, ...TRUONG_SA].map(([x, y]) => (
            <circle key={`${x},${y}`} cx={x} cy={y} r="4" />
          ))}
        </g>
        {/* Cờ cắm ở Hà Nội và TP. Hồ Chí Minh, chân cán cờ trùng với chấm */}
        <path d="M152 103V52M185 513V462" strokeWidth="3" strokeLinecap="round" className="stroke-ink" />
        <image href="/home/co-viet-nam.svg" x="153.5" y="52" width="42" height="28" />
        <image href="/home/co-viet-nam.svg" x="186.5" y="462" width="42" height="28" />
        {places.map(({ name, spot, house }) => (
          <g key={name}>
            <path d={`M${spot.join(" ")}L${house.join(" ")}`} strokeWidth="2.5" className="stroke-ink" />
            <circle cx={spot[0]} cy={spot[1]} r="5.5" strokeWidth="2.5" className="fill-accent stroke-ink" />
          </g>
        ))}
      </svg>

      {archipelagos.map(({ name, x, y }) => (
        <div key={name} style={percent(x, y)} className="absolute whitespace-nowrap text-[19px] font-bold leading-tight text-white">
          <Image src="/home/co-viet-nam.svg" alt="" width={30} height={20} loading="eager" className="mb-1 h-4 w-6 lg:h-5 lg:w-[30px]" />
          Quần đảo
          <br />
          {name}
        </div>
      ))}

      {places.map(({ name, image, house }, index) => (
        <div
          key={name}
          style={{ ...percent(house[0], house[1]), animationDelay: `${300 + index * 150}ms` }}
          className="drop-in absolute -ml-[10%] -mt-[9%] flex w-1/5 flex-col items-center"
        >
          <Image src={image} alt="" width={96} height={80} loading="eager" className="aspect-[6/5] w-full object-contain object-bottom" />
          <span className="-mt-0.5 whitespace-nowrap rounded-full bg-white px-2 text-[13px] font-semibold leading-5 text-ink lg:px-2.5 lg:text-sm lg:leading-6">
            {name}
          </span>
        </div>
      ))}
    </div>
      <figcaption className="mt-3 text-balance lg:-mx-2 text-center text-[19px] font-bold leading-snug text-white">
        <Image src="/home/co-viet-nam.svg" alt="" width={24} height={16} loading="eager" className="mr-1.5 inline-block h-4 w-6 align-[-1px]" />
        Hoàng&nbsp;Sa, Trường&nbsp;Sa là của Việt&nbsp;Nam
      </figcaption>
    </figure>
  );
}
