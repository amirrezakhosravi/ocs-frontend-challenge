import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/poppins/500.css";
import "./globals.css";

const peyda = localFont({
  src: [
    { path: "./fonts/peyda/Peyda-Thin.ttf", weight: "100", style: "normal" },
    { path: "./fonts/peyda/Peyda-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "./fonts/peyda/Peyda-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/peyda/Peyda-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/peyda/Peyda-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/peyda/Peyda-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/peyda/Peyda-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/peyda/Peyda-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "./fonts/peyda/Peyda-Black.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-peyda",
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
