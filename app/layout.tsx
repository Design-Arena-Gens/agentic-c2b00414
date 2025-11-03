import type { Metadata } from "next";
import { Crimson_Text, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const crimsonText = Crimson_Text({
  weight: ['400', '600', '700'],
  subsets: ["latin"],
  variable: '--font-crimson',
});

const lora = Lora({
  weight: ['400', '500', '600'],
  subsets: ["latin"],
  variable: '--font-lora',
});

export const metadata: Metadata = {
  title: "Библия онлайн — Свет и покой",
  description: "Священное пространство для чтения Библии онлайн",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${crimsonText.variable} ${lora.variable} antialiased bg-gradient-to-br from-sacred-light via-parchment-50 to-parchment-100 min-h-screen`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
