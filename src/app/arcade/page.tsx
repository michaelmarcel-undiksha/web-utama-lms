import { ArcadeClient } from "@/components/ArcadeClient";
import { Gamepad2 } from "lucide-react";

export default function ArcadePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-mono text-amber-300">
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>LATIHAN SOAL RETRO ARCADE</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">
          TRPL Arcade: Space Shooter Quiz
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-slate-300">
          Uji pemahaman Anda seputar OOP, UML/ERD, Git &amp; GitHub, serta
          Pengembangan Web Tim melalui game arcade interaktif.
        </p>
      </div>

      <ArcadeClient />
    </div>
  );
}
