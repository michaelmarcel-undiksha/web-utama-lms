import Link from "next/link";
import {
  Boxes,
  Network,
  GitBranch,
  Users,
  ArrowRight,
  Terminal,
  Sparkles,
  Gamepad2,
  BookOpen,
  ExternalLink,
  Code2,
} from "lucide-react";

const MICRO_LMS_URL =
  process.env.NEXT_PUBLIC_MICRO_LMS_URL || "https://elearning.undiksha.ac.id";

const CORE_TOPICS = [
  {
    number: "01",
    title: "OOP & Algoritma",
    description:
      "Pahami Class, Object, Encapsulation, Inheritance, Polymorphism, serta efisiensi algoritma pencarian dan struktur data.",
    href: "/modules?topic=OOP",
    labHref: "/oop-visualizer",
    labLabel: "Buka OOP Visualizer",
    icon: Boxes,
    accent: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
    glow: "hover:border-cyan-400/50",
    tags: ["Class & Object", "Encapsulation", "Binary Search"],
  },
  {
    number: "02",
    title: "Analisis & Desain (UML/ERD)",
    description:
      "Rancang Use Case, Class Diagram, Sequence Diagram, hingga skema basis data relasional lengkap dengan kardinalitas 1:1, 1:N, dan M:N.",
    href: "/modules?topic=UML%2FERD",
    labHref: "/diagrams",
    labLabel: "Lihat Galeri Diagram",
    icon: Network,
    accent: "text-violet-300 border-violet-400/30 bg-violet-500/10",
    glow: "hover:border-violet-400/50",
    tags: ["Class Diagram", "ERD Normalisasi", "Kardinalitas"],
  },
  {
    number: "03",
    title: "Version Control (Git & GitHub)",
    description:
      "Kuasai alur kerja kolaborasi modern: branching strategy, conventional commits, Pull Request, Code Review, dan resolusi merge conflict.",
    href: "/modules?topic=Git%20%26%20GitHub",
    labHref: "/git-workflow",
    labLabel: "Buka Git Cheatsheet",
    icon: GitBranch,
    accent: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
    glow: "hover:border-emerald-400/50",
    tags: ["Feature Branch", "Pull Request", "Merge Conflict"],
  },
  {
    number: "04",
    title: "Pengembangan Web Tim",
    description:
      "Bangun aplikasi Next.js App Router secara kolaboratif dengan TypeScript, manajemen environment variables, dan deployment ke Vercel.",
    href: "/modules?topic=Web%20Tim",
    labHref: "/arcade",
    labLabel: "Uji Pemahaman di Arcade",
    icon: Users,
    accent: "text-amber-300 border-amber-400/30 bg-amber-500/10",
    glow: "hover:border-amber-400/50",
    tags: ["App Router", "TypeScript", "Vercel CI/CD"],
  },
];

const LAB_TOOLS = [
  {
    title: "OOP Interactive Lab",
    desc: "Simulasi instansiasi object, pewarisan class, dan proteksi enkapsulasi secara visual.",
    href: "/oop-visualizer",
    icon: Boxes,
    badge: "Simulator",
  },
  {
    title: "Galeri UML & ERD",
    desc: "Studi kasus perpustakaan & e-commerce dengan embed Draw.io/Lucidchart & SQL.",
    href: "/diagrams",
    icon: Network,
    badge: "Blueprint",
  },
  {
    title: "Git Workflow Hub",
    desc: "Panduan step-by-step Git/GitHub lengkap dengan tombol salin perintah instan.",
    href: "/git-workflow",
    icon: GitBranch,
    badge: "Cheatsheet",
  },
  {
    title: "Space Shooter Quiz",
    desc: "Latihan soal interaktif OOP, UML/ERD, Git, dan Web Tim dalam format game arcade.",
    href: "/arcade",
    icon: Gamepad2,
    badge: "Arcade",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-[#0b1224] via-[#070b17] to-[#0f172a] p-6 sm:p-10 lg:p-14 shadow-2xl">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-mono text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>PEMROGRAMAN WEB &amp; REKAYASA PERANGKAT LUNAK</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Bangun Fondasi{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                Software Engineering
              </span>{" "}
              &amp; Web Modern
            </h1>

            <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
              <strong className="text-white">TRPL DevHub</strong> adalah portal pembelajaran
              interaktif untuk menguasai arsitektur <span className="text-cyan-300">OOP</span>,
              pemodelan <span className="text-violet-300">UML &amp; ERD</span>, alur kerja{" "}
              <span className="text-emerald-300">Git &amp; GitHub</span>, serta kolaborasi{" "}
              <span className="text-amber-300">Pengembangan Web Tim</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/modules"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] transition-all hover:bg-cyan-300"
              >
                <BookOpen className="h-4 w-4" />
                <span>Mulai Belajar Modul</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/oop-visualizer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Code2 className="h-4 w-4" />
                <span>Simulasi OOP Lab</span>
              </Link>
              <a
                href={MICRO_LMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-sm font-mono font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20"
              >
                <span>Kumpul Tugas di Micro-LMS</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Retro Terminal Preview */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-cyan-500/25 bg-[#04070f] shadow-[0_0_40px_rgba(34,211,238,0.12)]">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">trpl-devhub ~ zsh</span>
              </div>
              <div className="p-5 font-mono text-xs sm:text-sm space-y-2.5 text-slate-300">
                <p>
                  <span className="text-emerald-400">$</span> git checkout -b feat/oop-module
                </p>
                <p className="text-slate-500">Switched to a new branch &apos;feat/oop-module&apos;</p>
                <p>
                  <span className="text-emerald-400">$</span> npx tsc --noEmit &amp;&amp; npm run build
                </p>
                <p className="text-cyan-300">✓ 4 Modul Materi Teknis siap diakses</p>
                <p className="text-violet-300">✓ OOP Visualizer &amp; Galeri UML/ERD aktif</p>
                <p className="text-amber-300">✓ Space Shooter Quiz Arcade online</p>
                <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Filter: Konsep | Prinsip | Prosedural</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Topics */}
      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Kurikulum Inti
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              4 Pilar Pemrograman Web &amp; RPL
            </h2>
          </div>
          <Link
            href="/modules"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            <span>Lihat seluruh modul &amp; filter tingkat kesulitan</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {CORE_TOPICS.map((topic) => {
            const Icon = topic.icon;
            return (
              <div
                key={topic.number}
                className={`neon-card rounded-2xl p-6 transition-all ${topic.glow} flex flex-col justify-between gap-5`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${topic.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-500">
                      MODUL {topic.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{topic.title}</h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {topic.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <Link
                    href={topic.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-cyan-300 transition-colors"
                  >
                    <span>Pelajari Materi</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={topic.labHref}
                    className="text-xs font-mono text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                  >
                    {topic.labLabel}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Labs Strip */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400">
            Lab Praktik &amp; Evaluasi
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Eksplorasi Alat Interaktif
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LAB_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="neon-card group rounded-xl p-5 transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className="h-5 w-5 text-cyan-400 group-hover:text-cyan-300" />
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] font-mono text-slate-300">
                    {tool.badge}
                  </span>
                </div>
                <h3 className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {tool.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  {tool.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
