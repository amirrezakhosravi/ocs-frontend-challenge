import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/poppins/500.css";
import "./globals.css";

const peyda = localFont({
  src: "../peyda/Peyda-Regular[@fontbazi].ttf",
  weight: "400",
  style: "normal",
  variable: "--font-peyda-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: "شرکت بازرگانی اصولی شجاعی | خدمات گمرکی و حمل‌ونقل",
  description:
    "خدمات واردات و صادرات کالا، ترخیص، حمل‌ونقل و واردات خودرو با شرکت بازرگانی اصولی شجاعی.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={peyda.variable}>
      <body>{children}</body>
    </html>
  );
}
