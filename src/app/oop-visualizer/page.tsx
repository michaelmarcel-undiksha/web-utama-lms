import { OopVisualizerClient } from "@/components/OopVisualizerClient";
import { Boxes } from "lucide-react";

export default function OopVisualizerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono text-cyan-300">
          <Boxes className="h-3.5 w-3.5" />
          <span>SIMULATOR INTERAKTIF OOP</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          OOP Visualizer &amp; Code Lab
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-slate-300">
          Eksperimen langsung dengan konsep Class, Object, Encapsulation, dan
          Inheritance melalui analogi dunia nyata serta perbandingan sintaks
          TypeScript dan Java.
        </p>
      </div>

      <OopVisualizerClient />
    </div>
  );
}
