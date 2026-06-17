import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Car Type",
  description: "사지도 않을 차를 왜 그렇게 오래 보세요? 8문항으로 알아보는 나의 자동차 욕망 테스트",
  applicationName: "My Car Type",
  appleWebApp: {
    title: "My Car Type",
    capable: true,
    statusBarStyle: "default",
  },
  openGraph: {
    title: "My Car Type",
    description: "8문항으로 알아보는 나의 자동차 욕망 테스트",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "My Car Type",
    description: "8문항으로 알아보는 나의 자동차 욕망 테스트",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
