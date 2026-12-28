import { ModulesClient } from "@/components/ModulesClient";
import { BookOpen } from "lucide-react";

interface ModulesPageProps {
  searchParams: Promise<{ topic?: string }>;
}

export default async function ModulesPage({ searchParams }: ModulesPageProps) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-300">
          <BookOpen className="h-3.5 w-3.5" />
          <span>KURIKULUM TERSTRUKTUR</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Modul Pembelajaran Pemrograman Web &amp; RPL
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-slate-300">
          Jelajahi 4 modul inti dari konsep dasar hingga implementasi prosedural.
          Salin potongan kode langsung ke editor Anda dan kumpulkan tugas praktik
          melalui tautan <span className="text-emerald-300 font-mono">TRPL Micro-LMS</span>.
        </p>
      </div>

      <ModulesClient initialTopic={params.topic} />
    </div>
  );
}
