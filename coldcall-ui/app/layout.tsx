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
  description: "Cold calling operations platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${albert.variable} ${jetbrainsMono.variable} dark`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-screen bg-background text-on-surface font-sans antialiased selection:bg-[#F59E0B] selection:text-[#101113]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
