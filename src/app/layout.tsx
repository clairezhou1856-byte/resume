import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "简历自检10大坑 | 交互诊断",
  description: "1分钟简历自检：打分、总分、最低三项与修复提示。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
