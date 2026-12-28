import { GitWorkflowClient } from "@/components/GitWorkflowClient";
import { GitBranch } from "lucide-react";

export default function GitWorkflowPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
          <GitBranch className="h-3.5 w-3.5" />
          <span>PANDUAN &amp; CHEATSHEET GIT/GITHUB</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          Alur Kerja Git &amp; Kolaborasi Tim
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-slate-300">
          Panduan interaktif mulai dari inisialisasi repositori, feature
          branching, Pull Request, Code Review, hingga simulasi penyelesaian
          merge conflict.
        </p>
      </div>

      <GitWorkflowClient />
    </div>
  );
}
