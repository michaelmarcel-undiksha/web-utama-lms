import { DiagramsClient } from "@/components/DiagramsClient";
import { Network } from "lucide-react";

export default function DiagramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-mono text-violet-300">
          <Network className="h-3.5 w-3.5" />
          <span>GALERI STUDI KASUS UML &amp; ERD</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Analisis &amp; Desain Sistem (UML &amp; ERD)
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-slate-300">
          Pelajari studi kasus nyata perancangan sistem perpustakaan, e-commerce,
          dan akademik lengkap dengan struktur Primary/Foreign Key, relasi
          kardinalitas, serta integrasi Draw.io &amp; Lucidchart.
        </p>
      </div>

      <DiagramsClient />
    </div>
  );
}
