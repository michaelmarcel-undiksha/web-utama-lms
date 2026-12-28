"use client";

import { useState } from "react";
import { Gamepad2, RotateCcw, Maximize2, ExternalLink } from "lucide-react";

const GAME_URL = process.env.NEXT_PUBLIC_ARCADE_GAME_URL || "/game/index.html";

export function ArcadeClient() {
  const [reloadKey, setReloadKey] = useState(0);

  return (
    <div className="space-y-6">
      <div className="neon-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Gamepad2 className="h-5 w-5 text-amber-400" />
            <span className="font-mono text-sm font-bold text-white">
              Space Shooter Quiz — OOP, UML/ERD, Git &amp; Web Tim
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-mono text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Muat Ulang</span>
            </button>
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 text-xs font-mono text-amber-300 hover:bg-amber-500/20"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Layar Penuh</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="relative w-full bg-[#04070f]">
          <iframe
            key={reloadKey}
            src={GAME_URL}
            title="TRPL Space Shooter Quiz"
            className="h-[580px] w-full border-0"
            allow="fullscreen"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="neon-card rounded-xl p-4 space-y-1">
          <p className="font-mono text-xs text-cyan-400">KONTROL PESAWAT</p>
          <p className="text-sm text-slate-300">
            Gunakan tombol panah <strong>← / →</strong>, <strong>A / D</strong>,
            atau arahkan kursor mouse di dalam arena game.
          </p>
        </div>
        <div className="neon-card rounded-xl p-4 space-y-1">
          <p className="font-mono text-xs text-emerald-400">TEMBAK JAWABAN</p>
          <p className="text-sm text-slate-300">
            Tekan <strong>Spasi</strong> atau <strong>Klik Kiri</strong> untuk
            menembak kapsul jawaban yang benar (+100 poin).
          </p>
        </div>
        <div className="neon-card rounded-xl p-4 space-y-1">
          <p className="font-mono text-xs text-violet-400">CAKUPAN SOAL</p>
          <p className="text-sm text-slate-300">
            8 soal teknis mencakup OOP, UML/ERD, perintah Git, dan praktik
            pengembangan Web Tim.
          </p>
        </div>
      </div>
    </div>
  );
}
