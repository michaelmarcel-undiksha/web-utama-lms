"use client";

import { useState } from "react";
import { DIAGRAM_CASE_STUDIES } from "@/data/diagrams";
import { CodeBlock } from "@/components/CodeBlock";
import { Network, Key, Link2, ExternalLink, Database } from "lucide-react";

export function DiagramsClient() {
  const [selectedId, setSelectedId] = useState(DIAGRAM_CASE_STUDIES[0].id);
  const current =
    DIAGRAM_CASE_STUDIES.find((d) => d.id === selectedId) ||
    DIAGRAM_CASE_STUDIES[0];

  return (
    <div className="space-y-8">
      {/* Case Study Tabs */}
      <div className="flex flex-wrap gap-3">
        {DIAGRAM_CASE_STUDIES.map((study) => (
          <button
            key={study.id}
            type="button"
            onClick={() => setSelectedId(study.id)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
              study.id === current.id
                ? "bg-violet-400 text-slate-950 shadow-[0_0_20px_rgba(167,139,250,0.3)]"
                : "border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-violet-400/50"
            }`}
          >
            {study.title}
          </button>
        ))}
      </div>

      {/* Header Card */}
      <div className="neon-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between border-b border-slate-800 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-violet-400/35 bg-violet-500/10 px-2.5 py-0.5 text-xs font-mono text-violet-300">
                {current.category}
              </span>
              <span className="text-xs font-mono text-slate-400">
                Domain: {current.domain}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white">{current.title}</h2>
            <p className="max-w-3xl text-sm text-slate-300 leading-relaxed">
              {current.summary}
            </p>
          </div>

          <a
            href={current.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-mono font-semibold text-cyan-300 hover:bg-cyan-500/20"
          >
            <span>Buka Editor {current.embedTool}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Visual Entity / Class Blueprint Grid */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <Database className="h-4 w-4" />
            <span>Struktur Entitas &amp; Atribut Kunci</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {current.entities.map((ent) => (
              <div
                key={ent.name}
                className="overflow-hidden rounded-xl border border-slate-700/80 bg-[#050811]"
              >
                <div className="border-b border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 font-mono text-sm font-bold text-cyan-300">
                  {ent.name}
                </div>
                <div className="p-3.5 space-y-1.5 font-mono text-xs">
                  <div className="flex items-center gap-1.5 text-amber-300 font-semibold">
                    <Key className="h-3.5 w-3.5 shrink-0" />
                    <span>PK: {ent.pk}</span>
                  </div>
                  {ent.attributes.map((attr) => (
                    <div key={attr} className="text-slate-300 pl-5">
                      {attr}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cardinality Relations */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400">
            <Link2 className="h-4 w-4" />
            <span>Penjelasan Relasi &amp; Kardinalitas</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {current.relations.map((rel) => (
              <div
                key={`${rel.from}-${rel.to}`}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-white">
                    {rel.from} → {rel.to}
                  </span>
                  <span className="rounded-full border border-violet-400/40 bg-violet-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-violet-300">
                    {rel.cardinality}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-cyan-300/90">
                  {rel.fkColumn}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {rel.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Draw.io / Lucidchart Interactive Embed Slot + SQL Preview */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Slot Embed {current.embedTool}
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                Interactive Canvas
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#04070f] h-64 flex flex-col items-center justify-center p-6 text-center space-y-3">
              <Network className="h-10 w-10 text-violet-400/80" />
              <p className="text-sm font-semibold text-white">
                Canvas {current.embedTool}: {current.title}
              </p>
              <p className="text-xs text-slate-400 max-w-sm">
                Gunakan tombol di bawah untuk membuka atau mengedit diagram
                langsung di {current.embedTool}, atau tempel URL embed tim Anda
                pada konfigurasi studi kasus.
              </p>
              <a
                href={current.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/40 bg-violet-500/15 px-3.5 py-2 text-xs font-mono text-violet-300 hover:bg-violet-500/25"
              >
                <span>Luncurkan {current.embedTool}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Implementasi Query / Logic
            </span>
            <CodeBlock
              code={current.sqlPreview}
              language={current.category === "ERD" ? "sql" : "typescript"}
              title={
                current.category === "ERD"
                  ? `${current.id}.sql`
                  : `${current.id}.ts`
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
