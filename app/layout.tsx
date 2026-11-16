import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/poppins/500.css";
import { messages } from "@/i18n";
import "./globals.css";

const peyda = localFont({
  src: [
    { path: "./fonts/peyda/Peyda-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/peyda/Peyda-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/peyda/Peyda-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/peyda/Peyda-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-peyda",
  display: "swap",
});

export const metadata: Metadata = {
  title: messages.layout.metadata.title,
  description: messages.layout.metadata.description,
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
