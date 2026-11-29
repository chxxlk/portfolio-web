import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import Navbar from "@/components/layout/navbar";

const cozette = localFont({
  src: "../../public/fonts/CozetteVector.ttf",
  variable: "--font-cozette",
});

export const metadata: Metadata = {
  title: "Chris Portfolio",
  description:
    "Chris is a full-stack developer building fast, pixel-perfect web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cozette.variable} antialiased bg-[#0d0d0d] text-white`}
      >
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
