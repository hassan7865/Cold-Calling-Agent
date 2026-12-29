import type { Metadata } from "next";
import { Albert_Sans, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/context/AppProviders";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["600", "700", "800"],
});

const albert = Albert_Sans({
  subsets: ["latin"],
  variable: "--font-albert",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CallAgent",
  description: "Precision outbound calling & sales telemetry studio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${albert.variable} ${jetbrainsMono.variable} dark`} suppressHydrationWarning>
      <body className="min-h-screen bg-background text-on-surface font-sans antialiased selection:bg-[#F59E0B] selection:text-[#0A0B0D]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
