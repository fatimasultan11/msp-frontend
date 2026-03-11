import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClientLocaleSync } from "@/components/providers/ClientLocaleSync";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Madinah Spaces | Pilgrimage & Umrah",
  description: "From Arrive to Prayse, We Manage It All. Book stays, flights, transport and Umrah packages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(geistSans.variable, geistMono.variable)}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ClientLocaleSync />
        {children}
      </body>
    </html>
  );
}
