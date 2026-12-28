import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "TRPL DevHub | Portal Pembelajaran Pemrograman Web & RPL",
  description:
    "Platform pembelajaran interaktif mata kuliah Pemrograman Web & Rekayasa Perangkat Lunak: OOP, UML & ERD, Git & GitHub, dan Pengembangan Web Tim.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark">
      <body className="min-h-screen flex flex-col bg-[#060913] text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        <div className="fixed inset-0 cyber-grid-bg pointer-events-none -z-20" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(167,139,250,0.07),transparent_50%)] pointer-events-none -z-10" />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
