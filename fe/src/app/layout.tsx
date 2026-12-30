import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Lanternest",
    template: "%s | Lanternest",
  },
  description: "Đặt nhà ở ngắn ngày tại Việt Nam.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: tiện ích trình duyệt có thể thêm class vào thẻ html
    <html lang="vi" className={beVietnamPro.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
