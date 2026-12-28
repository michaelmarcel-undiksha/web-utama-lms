"use client";

import { useState } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import {
  Boxes,
  Lock,
  GitFork,
  Cpu,
  Plus,
  Play,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

type ConceptTab = "class-object" | "encapsulation" | "inheritance";
type CodeLang = "typescript" | "java";

interface SimInstance {
  id: number;
  nama: string;
  baterai: number;
  jarakTempuh: number;
}

const ANALOGY_DATA: Record<
  ConceptTab,
  {
    title: string;
    analogyTitle: string;
    analogy: string;
    tsCode: string;
    javaCode: string;
  }
> = {
  "class-object": {
    title: "Class & Object (Blueprint vs Instance)",
    analogyTitle: "Analogi Dunia Nyata: Cetakan Kue / Blueprint Mobil",
    analogy:
      "Class adalah cetak biru (blueprint) arsitektur mobil listrik—mendefinisikan atribut (model, kapasitas baterai) dan perilaku (berjalan, isi daya). Object adalah unit mobil nyata di jalan raya yang dibuat dari cetakan tersebut, masing-masing memiliki state independen di memori.",
    tsCode: `class MobilListrik {
  public model: string;
  public baterai: number;

  constructor(model: string, baterai = 100) {
    this.model = model;
    this.baterai = baterai;
  }

  public jalan(km: number): void {
    this.baterai = Math.max(0, this.baterai - km * 2);
  }
}

const unitA = new MobilListrik("Ioniq 5", 90);
const unitB = new MobilListrik("BYD Seal", 75);
unitA.jalan(10); // Hanya baterai unitA yang berkurang`,
    javaCode: `public class MobilListrik {
    public String model;
    public int baterai;

    public MobilListrik(String model, int baterai) {
        this.model = model;
        this.baterai = baterai;
    }

    public void jalan(int km) {
        this.baterai = Math.max(0, this.baterai - km * 2);
    }
}`,
  },
  encapsulation: {
    title: "Encapsulation (Proteksi State Internal)",
    analogyTitle: "Analogi Dunia Nyata: Mesin ATM & Saldo Rekening",
    analogy:
      "Nasabah tidak boleh mengubah angka saldo di database bank secara langsung. Akses ke saldo bersifat private dan hanya bisa diubah melalui method resmi seperti setor() atau tarik() yang memiliki validasi aturan bisnis.",
    tsCode: `class DompetDigital {
  private saldo: number;

  constructor(saldoAwal: number) {
    this.saldo = Math.max(0, saldoAwal);
  }

  public getSaldo(): number {
    return this.saldo;
  }

  public tarik(jumlah: number): string {
    if (jumlah <= 0) return "Nominal harus > 0";
    if (jumlah > this.saldo) return "Saldo tidak mencukupi!";
    this.saldo -= jumlah;
    return \`Penarikan Rp\${jumlah.toLocaleString()} berhasil.\`;
  }
}`,
    javaCode: `public class DompetDigital {
    private double saldo;

    public DompetDigital(double saldoAwal) {
        this.saldo = Math.max(0, saldoAwal);
    }

    public double getSaldo() {
        return this.saldo;
    }

    public boolean tarik(double jumlah) {
        if (jumlah <= 0 || jumlah > this.saldo) return false;
        this.saldo -= jumlah;
        return true;
    }
}`,
  },
  inheritance: {
    title: "Inheritance (Pewarisan Class)",
    analogyTitle: "Analogi Dunia Nyata: Kendaraan → Mobil → MobilSport",
    analogy:
      "Daripada menulis ulang atribut kecepatan dan method nyalakanMesin() di setiap jenis kendaraan, subclass cukup mewarisi (extends) superclass Kendaraan lalu menambahkan fitur spesifik seperti aktifkanTurbo().",
    tsCode: `class Kendaraan {
  constructor(public merk: string, protected kecepatan = 0) {}

  public gas(tambah: number): void {
    this.kecepatan += tambah;
  }
}

class MobilSport extends Kendaraan {
  public aktifkanTurbo(): void {
    this.gas(60); // Mengakses method warisan
  }
}`,
    javaCode: `public class Kendaraan {
    protected String merk;
    protected int kecepatan = 0;

    public Kendaraan(String merk) {
        this.merk = merk;
    }

    public void gas(int tambah) {
        this.kecepatan += tambah;
    }
}

public class MobilSport extends Kendaraan {
    public MobilSport(String merk) {
        super(merk);
    }

    public void aktifkanTurbo() {
        this.gas(60);
    }
}`,
  },
};

export function OopVisualizerClient() {
  const [activeTab, setActiveTab] = useState<ConceptTab>("class-object");
  const [lang, setLang] = useState<CodeLang>("typescript");

  // Interactive Class & Object State
  const [newModel, setNewModel] = useState("Wuling AirEV");
  const [instances, setInstances] = useState<SimInstance[]>([
    { id: 1, nama: "Ioniq 5", baterai: 90, jarakTempuh: 12 },
    { id: 2, nama: "BYD Seal", baterai: 76, jarakTempuh: 24 },
  ]);

  // Interactive Encapsulation State
  const [saldo, setSaldo] = useState(500000);
  const [withdrawAmount, setWithdrawAmount] = useState(150000);
  const [encapLog, setEncapLog] = useState<string>(
    "Status: State saldo terlindungi oleh modifier private."
  );
  const [encapError, setEncapError] = useState(false);

  // Interactive Inheritance State
  const [baseSpeed, setBaseSpeed] = useState(40);
  const [turboActive, setTurboActive] = useState(false);

  const handleCreateObject = () => {
    if (!newModel.trim()) return;
    setInstances((prev) => [
      ...prev,
      {
        id: Date.now(),
        nama: newModel.trim(),
        baterai: 100,
        jarakTempuh: 0,
      },
    ]);
    setNewModel("");
  };

  const handleDrive = (id: number) => {
    setInstances((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              baterai: Math.max(0, item.baterai - 10),
              jarakTempuh: item.jarakTempuh + 5,
            }
          : item
      )
    );
  };

  const handleDirectHack = () => {
    setEncapError(true);
    setEncapLog(
      "Compile Error: Property 'saldo' is private and only accessible within class 'DompetDigital'."
    );
  };

  const handleValidWithdraw = () => {
    if (withdrawAmount <= 0) {
      setEncapError(true);
      setEncapLog("Validasi Gagal: Nominal penarikan harus lebih dari Rp0.");
      return;
    }
    if (withdrawAmount > saldo) {
      setEncapError(true);
      setEncapLog("Validasi Gagal: Saldo tidak mencukupi untuk penarikan ini.");
      return;
    }
    setEncapError(false);
    setSaldo((prev) => prev - withdrawAmount);
    setEncapLog(
      `Sukses via method tarik(): Saldo berkurang Rp${withdrawAmount.toLocaleString("id-ID")}.`
    );
  };

  const currentInfo = ANALOGY_DATA[activeTab];

  return (
    <div className="space-y-8">
      {/* Concept Selector */}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setActiveTab("class-object")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "class-object"
              ? "bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
              : "border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-400/50"
          }`}
        >
          <Boxes className="h-4 w-4" />
          <span>Class &amp; Object</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("encapsulation")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "encapsulation"
              ? "bg-violet-400 text-slate-950 shadow-[0_0_20px_rgba(167,139,250,0.3)]"
              : "border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-violet-400/50"
          }`}
        >
          <Lock className="h-4 w-4" />
          <span>Encapsulation</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("inheritance")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
            activeTab === "inheritance"
              ? "bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(52,211,153,0.3)]"
              : "border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-emerald-400/50"
          }`}
        >
          <GitFork className="h-4 w-4" />
          <span>Inheritance</span>
        </button>
      </div>

      {/* Main Grid: Interactive Simulator + Code Comparison */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Simulator */}
        <div className="lg:col-span-6 space-y-6">
          <div className="neon-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
              <Cpu className="h-4 w-4" />
              <span>{currentInfo.analogyTitle}</span>
            </div>
            <h2 className="text-xl font-bold text-white">{currentInfo.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {currentInfo.analogy}
            </p>
          </div>

          {activeTab === "class-object" && (
            <div className="neon-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white">
                  Simulator Instansiasi Object
                </h3>
                <span className="text-xs font-mono text-cyan-300">
                  {instances.length} Object di Memori
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newModel}
                  onChange={(e) => setNewModel(e.target.value)}
                  placeholder="Nama model mobil..."
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCreateObject}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>new MobilListrik()</span>
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {instances.map((inst, idx) => (
                  <div
                    key={inst.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-cyan-400">
                        instance_{idx + 1}
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                        {inst.jarakTempuh} km
                      </span>
                    </div>
                    <p className="font-bold text-white">{inst.nama}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono text-slate-400">
                        <span>baterai</span>
                        <span>{inst.baterai}%</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="h-full bg-cyan-400 transition-all"
                          style={{ width: `${inst.baterai}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDrive(inst.id)}
                      disabled={inst.baterai === 0}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 py-1.5 text-xs font-mono text-cyan-300 hover:bg-cyan-500/20 disabled:opacity-40 cursor-pointer"
                    >
                      <Play className="h-3 w-3" />
                      <span>jalan(5)</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "encapsulation" && (
            <div className="neon-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white">
                  Uji Proteksi Access Modifier
                </h3>
                <span className="rounded-md border border-violet-400/30 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-300">
                  private saldo
                </span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-mono text-slate-400">
                    dompet.getSaldo()
                  </p>
                  <p className="text-2xl font-bold text-white font-mono">
                    Rp{saldo.toLocaleString("id-ID")}
                  </p>
                </div>
                <Lock className="h-7 w-7 text-violet-400/70" />
              </div>

              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-mono text-white focus:border-violet-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleValidWithdraw}
                    className="rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-300 cursor-pointer"
                  >
                    dompet.tarik()
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleDirectHack}
                  className="w-full rounded-xl border border-rose-500/40 bg-rose-500/10 py-2 text-xs font-mono text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                >
                  Coba Akses Langsung: dompet.saldo = 99999999
                </button>
              </div>

              <div
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs font-mono ${
                  encapError
                    ? "border-rose-500/40 bg-rose-950/40 text-rose-300"
                    : "border-emerald-500/40 bg-emerald-950/40 text-emerald-300"
                }`}
              >
                {encapError ? (
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <span>{encapLog}</span>
              </div>
            </div>
          )}

          {activeTab === "inheritance" && (
            <div className="neon-card rounded-2xl p-6 space-y-5">
              <h3 className="font-bold text-white">
                Hierarki Pewarisan Superclass → Subclass
              </h3>

              <div className="space-y-3">
                <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-4">
                  <p className="text-xs font-mono text-slate-400">
                    Superclass: Kendaraan
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    merk = &quot;GT-R&quot; | protected kecepatan = {baseSpeed} km/j
                  </p>
                </div>

                <div className="flex justify-center text-emerald-400 font-mono text-xs">
                  ▲ extends Kendaraan
                </div>

                <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/20 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-mono text-emerald-300">
                      Subclass: MobilSport
                    </p>
                    <span className="font-mono text-sm font-bold text-white">
                      Total: {baseSpeed + (turboActive ? 60 : 0)} km/j
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setBaseSpeed((s) => s + 20)}
                      className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-mono text-slate-200 hover:border-cyan-400 cursor-pointer"
                    >
                      gas(20) [Warisan]
                    </button>
                    <button
                      type="button"
                      onClick={() => setTurboActive((t) => !t)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-mono font-bold cursor-pointer ${
                        turboActive
                          ? "bg-amber-400 text-slate-950"
                          : "border border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                      }`}
                    >
                      {turboActive ? "Matikan Turbo" : "aktifkanTurbo() [+60]"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Code Comparison */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300">
              Perbandingan Implementasi Kode
            </h3>
            <div className="inline-flex rounded-lg border border-slate-700 bg-slate-900 p-1">
              <button
                type="button"
                onClick={() => setLang("typescript")}
                className={`rounded-md px-3 py-1 text-xs font-mono cursor-pointer ${
                  lang === "typescript"
                    ? "bg-cyan-400 text-slate-950 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                TypeScript
              </button>
              <button
                type="button"
                onClick={() => setLang("java")}
                className={`rounded-md px-3 py-1 text-xs font-mono cursor-pointer ${
                  lang === "java"
                    ? "bg-amber-400 text-slate-950 font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Java
              </button>
            </div>
          </div>

          <CodeBlock
            code={lang === "typescript" ? currentInfo.tsCode : currentInfo.javaCode}
            language={lang}
            title={
              lang === "typescript"
                ? `${activeTab}.ts`
                : `${activeTab.replace("-", "")}.java`
            }
          />
        </div>
      </div>
    </div>
  );
}
