import Link from "next/link";
import { Terminal, ExternalLink } from "lucide-react";

const MICRO_LMS_URL =
  process.env.NEXT_PUBLIC_MICRO_LMS_URL || "https://elearning.undiksha.ac.id";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811]/90 py-8 mt-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              TRPL DevHub — Portal Pembelajaran Pemrograman Web &amp; RPL
            </p>
            <p className="text-xs text-slate-400">
              Materi OOP, UML &amp; ERD, Git &amp; GitHub, serta Pengembangan Aplikasi Web Berbasis Tim.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <Link href="/modules" className="hover:text-cyan-300 transition-colors">
            Modul
          </Link>
          <Link href="/oop-visualizer" className="hover:text-cyan-300 transition-colors">
            OOP Lab
          </Link>
          <Link href="/diagrams" className="hover:text-cyan-300 transition-colors">
            UML &amp; ERD
          </Link>
          <Link href="/git-workflow" className="hover:text-cyan-300 transition-colors">
            Git Flow
          </Link>
          <Link href="/arcade" className="hover:text-cyan-300 transition-colors">
            Arcade
          </Link>
          <a
            href={MICRO_LMS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <span>TRPL Micro-LMS</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
