import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAT VPS 情报中心",
  description: "只收录一手消息的国内轻量云服务器 VPS / NAT 套餐优惠情报中心，以 vps.soy 为小众度对标基准。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
