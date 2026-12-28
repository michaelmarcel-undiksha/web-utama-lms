"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Terminal,
  BookOpen,
  Boxes,
  Network,
  GitBranch,
  Gamepad2,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Beranda", icon: Terminal },
  { href: "/modules", label: "Modul", icon: BookOpen },
  { href: "/oop-visualizer", label: "OOP Lab", icon: Boxes },
  { href: "/diagrams", label: "UML & ERD", icon: Network },
  { href: "/git-workflow", label: "Git Flow", icon: GitBranch },
  { href: "/arcade", label: "Arcade", icon: Gamepad2 },
];

const MICRO_LMS_URL =
  process.env.NEXT_PUBLIC_MICRO_LMS_URL || "https://elearning.undiksha.ac.id";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/15 bg-[#060913]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.2)] transition-transform group-hover:scale-105">
            <Terminal className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white">
              TRPL <span className="text-cyan-400">DevHub</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
              Web &amp; Software Eng.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(34,211,238,0.12)]"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={MICRO_LMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-mono font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 hover:border-emerald-400/60"
          >
            <span>TRPL Micro-LMS</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-lg border border-slate-700 bg-slate-900/80 p-2 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-300"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-[#070b17]/95 px-4 py-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <a
            href={MICRO_LMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-2.5 text-xs font-mono font-semibold text-emerald-300"
          >
            <span>Buka TRPL Micro-LMS</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
