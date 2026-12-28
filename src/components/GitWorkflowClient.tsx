"use client";

import { useState } from "react";
import { GIT_WORKFLOW_STEPS, GIT_CHEATSHEET } from "@/data/gitCommands";
import { CopyButton } from "@/components/CopyButton";
import {
  GitBranch,
  GitCommit,
  GitMerge,
  GitPullRequest,
  AlertTriangle,
  CheckCircle2,
  Terminal,
} from "lucide-react";

type ConflictChoice = "unresolved" | "current" | "incoming" | "both";

export function GitWorkflowClient() {
  const [activeStepId, setActiveStepId] = useState(GIT_WORKFLOW_STEPS[0].id);
  const [conflictChoice, setConflictChoice] =
    useState<ConflictChoice>("unresolved");

  const activeStep =
    GIT_WORKFLOW_STEPS.find((s) => s.id === activeStepId) ||
    GIT_WORKFLOW_STEPS[0];

  const getConflictPreview = () => {
    if (conflictChoice === "current") {
      return `export const API_TIMEOUT = 5000; // dari branch feat/timeout`;
    }
    if (conflictChoice === "incoming") {
      return `export const API_TIMEOUT = 10000; // dari origin/main`;
    }
    if (conflictChoice === "both") {
      return `export const API_TIMEOUT_FAST = 5000;\nexport const API_TIMEOUT_MAX = 10000;`;
    }
    return `<<<<<<< HEAD (feat/timeout)
export const API_TIMEOUT = 5000;
=======
export const API_TIMEOUT = 10000;
>>>>>>> origin/main`;
  };

  return (
    <div className="space-y-10">
      {/* Interactive 6-Step Workflow */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
          <GitPullRequest className="h-4 w-4" />
          <span>Alur Kerja Kolaborasi Tim (6 Fase)</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {GIT_WORKFLOW_STEPS.map((step) => {
            const isActive = step.id === activeStep.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                className={`rounded-xl p-3.5 text-left transition-all cursor-pointer border ${
                  isActive
                    ? "border-emerald-400/60 bg-emerald-500/15 shadow-[0_0_16px_rgba(52,211,153,0.18)]"
                    : "border-slate-800 bg-slate-900/70 hover:border-slate-700"
                }`}
              >
                <span className="font-mono text-[11px] font-bold text-emerald-400">
                  FASE {step.phase}
                </span>
                <p className="mt-1 text-xs font-semibold text-white line-clamp-2">
                  {step.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail */}
        <div className="neon-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="rounded-md border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-300">
                FASE {activeStep.phase}
              </span>
              <h2 className="text-xl font-bold text-white">{activeStep.title}</h2>
            </div>
            <GitBranch className="h-5 w-5 text-emerald-400" />
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {activeStep.summary}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#04070f] p-4">
            <code className="text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto">
              $ {activeStep.command}
            </code>
            <CopyButton text={activeStep.command} label="Salin Perintah" />
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3.5 text-xs text-amber-200">
            <GitCommit className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
            <span>
              <strong>Praktik Terbaik:</strong> {activeStep.tip}
            </span>
          </div>
        </div>
      </section>

      {/* Merge Conflict Interactive Simulator */}
      <section className="neon-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
              <AlertTriangle className="h-4 w-4" />
              <span>Simulator Resolusi Merge Conflict</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Latihan Menyelesaikan Konflik pada{" "}
              <code className="text-cyan-300 text-base">src/config.ts</code>
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setConflictChoice("current")}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono cursor-pointer ${
                conflictChoice === "current"
                  ? "bg-cyan-400 text-slate-950 font-bold"
                  : "border border-slate-700 bg-slate-900 text-slate-300"
              }`}
            >
              Accept Current (HEAD)
            </button>
            <button
              type="button"
              onClick={() => setConflictChoice("incoming")}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono cursor-pointer ${
                conflictChoice === "incoming"
                  ? "bg-emerald-400 text-slate-950 font-bold"
                  : "border border-slate-700 bg-slate-900 text-slate-300"
              }`}
            >
              Accept Incoming (main)
            </button>
            <button
              type="button"
              onClick={() => setConflictChoice("both")}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono cursor-pointer ${
                conflictChoice === "both"
                  ? "bg-violet-400 text-slate-950 font-bold"
                  : "border border-slate-700 bg-slate-900 text-slate-300"
              }`}
            >
              Accept Both
            </button>
            {conflictChoice !== "unresolved" && (
              <button
                type="button"
                onClick={() => setConflictChoice("unresolved")}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-mono text-slate-400 hover:text-white cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#04070f]">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-2 text-xs font-mono">
            <span className="text-slate-400">src/config.ts</span>
            {conflictChoice === "unresolved" ? (
              <span className="text-rose-400">⚠ 1 Merge Conflict terdeteksi</span>
            ) : (
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Siap di-stage (git add src/config.ts)
              </span>
            )}
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed">
            <code>{getConflictPreview()}</code>
          </pre>
        </div>

        {conflictChoice !== "unresolved" && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
              <GitMerge className="h-4 w-4" />
              <span>
                Langkah selanjutnya: git add src/config.ts &amp;&amp; git commit -m
                &quot;chore: resolve merge conflict&quot;
              </span>
            </div>
            <CopyButton
              text='git add src/config.ts && git commit -m "chore: resolve merge conflict"'
            />
          </div>
        )}
      </section>

      {/* Cheatsheet Grid */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
          <Terminal className="h-4 w-4" />
          <span>Cheatsheet Perintah Git Harian</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {GIT_CHEATSHEET.map((group) => (
            <div
              key={group.category}
              className="neon-card rounded-2xl p-5 space-y-4"
            >
              <h3 className="font-bold text-white border-b border-slate-800 pb-2.5">
                {group.category}
              </h3>
              <div className="space-y-3">
                {group.items.map((item) => (
                  <div
                    key={item.command}
                    className="rounded-xl border border-slate-800 bg-[#04070f] p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-cyan-300 break-all">
                        {item.command}
                      </code>
                      <CopyButton text={item.command} label="Salin" />
                    </div>
                    <p className="text-xs text-slate-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
