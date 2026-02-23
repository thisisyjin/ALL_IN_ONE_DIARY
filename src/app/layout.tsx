import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "All-in-One Daily Diary",
  description: "건강, 불릿 저널, 지출을 한 페이지에서 관리하는 다이어리",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
