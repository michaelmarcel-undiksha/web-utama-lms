export type TopicCategory = "OOP" | "UML/ERD" | "Git & GitHub" | "Web Tim";
export type DifficultyLevel = "Konsep" | "Prinsip" | "Prosedural";

export interface LessonSnippet {
  id: string;
  title: string;
  topic: TopicCategory;
  level: DifficultyLevel;
  summary: string;
  points: string[];
  codeTitle: string;
  codeLanguage: string;
  code: string;
}

export interface LearningModule {
  id: string;
  number: string;
  topic: TopicCategory;
  title: string;
  subtitle: string;
  description: string;
  estimatedTime: string;
  lmsTaskUrl: string;
  lmsTaskTitle: string;
  accentColor: "cyan" | "violet" | "emerald" | "amber";
  lessons: LessonSnippet[];
}

const BASE_LMS =
  process.env.NEXT_PUBLIC_MICRO_LMS_URL || "https://elearning.undiksha.ac.id";

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: "oop-algoritma",
    number: "01",
    topic: "OOP",
    title: "Konsep Pemrograman Berorientasi Objek (OOP) & Algoritma",
    subtitle: "Class, Object, Encapsulation, Inheritance, Polymorphism & Kompleksitas",
    description:
      "Membangun fondasi arsitektur kode modular menggunakan paradigma OOP serta menganalisis efisiensi algoritma pencarian dan pengurutan dalam pengembangan backend maupun frontend.",
    estimatedTime: "120 Menit",
    lmsTaskUrl: `${BASE_LMS}/mod/assign/view.php?id=101`,
    lmsTaskTitle: "Tugas Praktik 01: Implementasi Class & Inheritance",
    accentColor: "cyan",
    lessons: [
      {
        id: "oop-class-object",
        title: "Class, Constructor & Instansiasi Object",
        topic: "OOP",
        level: "Konsep",
        summary:
          "Class bertindak sebagai blueprint (cetakan), sedangkan Object adalah instance nyata di memori yang memiliki state (atribut) dan behavior (method).",
        points: [
          "Gunakan constructor untuk menjamin object selalu lahir dalam state yang valid.",
          "Pisahkan properti data dan method perilaku agar tanggung jawab object jelas.",
          "Manfaatkan TypeScript interface/type untuk kontrak struktur data.",
        ],
        codeTitle: "mahasiswa.ts",
        codeLanguage: "typescript",
        code: `class Mahasiswa {
  public readonly nim: string;
  public nama: string;
  private ipk: number;

  constructor(nim: string, nama: string, ipkAwal: number) {
    this.nim = nim;
    this.nama = nama;
    this.ipk = ipkAwal;
  }

  public getProfil(): string {
    return \`\${this.nim} - \${this.nama} (IPK: \${this.ipk.toFixed(2)})\`;
  }
}

const mhs1 = new Mahasiswa("2315091001", "Ayu Lestari", 3.85);
console.log(mhs1.getProfil());`,
      },
      {
        id: "oop-encapsulation-inheritance",
        title: "Encapsulation & Inheritance",
        topic: "OOP",
        level: "Prinsip",
        summary:
          "Encapsulation melindungi integritas state internal melalui access modifier (private/protected), sedangkan Inheritance memungkinkan pewarisan atribut dan perilaku dari superclass ke subclass.",
        points: [
          "Atribut sensitif seperti saldo atau password wajib bersifat private dan diubah lewat method tervalidasi.",
          "Gunakan keyword extends dan super() untuk mewarisi dan memperluas fungsionalitas class induk.",
          "Terapkan prinsip Single Responsibility agar hierarki pewarisan tetap dangkal dan bersih.",
        ],
        codeTitle: "rekening.ts",
        codeLanguage: "typescript",
        code: `class AkunPengguna {
  protected username: string;

  constructor(username: string) {
    this.username = username;
  }

  public info(): string {
    return \`User: @\${this.username}\`;
  }
}

class AkunPremium extends AkunPengguna {
  private poinReward = 0;

  constructor(username: string, poinAwal: number) {
    super(username);
    this.tambahPoin(poinAwal);
  }

  public tambahPoin(jumlah: number): void {
    if (jumlah < 0) throw new Error("Poin tidak boleh negatif");
    this.poinReward += jumlah;
  }

  public getPoin(): number {
    return this.poinReward;
  }
}`,
      },
      {
        id: "oop-algo-search",
        title: "Algoritma Binary Search pada Koleksi Object",
        topic: "OOP",
        level: "Prosedural",
        summary:
          "Menggabungkan struktur data terurut dengan algoritma Binary Search O(log n) untuk pencarian data katalog secara efisien.",
        points: [
          "Pastikan array telah terurut berdasarkan kunci pencarian (misal: id atau kode).",
          "Hitung indeks tengah dengan Math.floor((left + right) / 2) untuk membagi ruang pencarian.",
          "Kompleksitas waktu O(log n) jauh lebih cepat dibanding Linear Search O(n) pada dataset besar.",
        ],
        codeTitle: "binarySearch.ts",
        codeLanguage: "typescript",
        code: `interface Produk {
  id: number;
  nama: string;
}

function cariProdukById(daftar: Produk[], targetId: number): Produk | null {
  let left = 0;
  let right = daftar.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (daftar[mid].id === targetId) return daftar[mid];
    if (daftar[mid].id < targetId) left = mid + 1;
    else right = mid - 1;
  }
  return null;
}`,
      },
    ],
  },
  {
    id: "uml-erd",
    number: "02",
    topic: "UML/ERD",
    title: "Analisis & Desain Sistem (UML, ERD)",
    subtitle: "Use Case, Class Diagram, Sequence Diagram & Entity Relationship Diagram",
    description:
      "Merancang cetak biru sistem perangkat lunak sebelum menulis kode: pemodelan kebutuhan aktor dengan UML serta perancangan skema basis data relasional yang ternormalisasi.",
    estimatedTime: "100 Menit",
    lmsTaskUrl: `${BASE_LMS}/mod/assign/view.php?id=102`,
    lmsTaskTitle: "Tugas Praktik 02: Desain Class Diagram & ERD",
    accentColor: "violet",
    lessons: [
      {
        id: "uml-usecase-class",
        title: "Pemodelan Use Case & Class Diagram",
        topic: "UML/ERD",
        level: "Konsep",
        summary:
          "Use Case Diagram memetakan interaksi aktor dengan fungsionalitas sistem, sementara Class Diagram mendefinisikan struktur class, atribut, method, dan relasinya.",
        points: [
          "Relasi Association, Aggregation (◇), Composition (◆), dan Generalization (▷) memiliki arti semantik berbeda.",
          "Gunakan notasi visibilitas: + (public), - (private), # (protected).",
          "Setiap Use Case utama idealnya memiliki skenario normal dan skenario alternatif.",
        ],
        codeTitle: "class-diagram-mermaid.mmd",
        codeLanguage: "mermaid",
        code: `classDiagram
  class Anggota {
    -id: UUID
    +nama: string
    +pinjamBuku(kode: string)
  }
  class Peminjaman {
    -id: UUID
    +tanggalPinjam: Date
    +hitungDenda(): number
  }
  Anggota "1" --> "0..*" Peminjaman : melakukan`,
      },
      {
        id: "erd-kardinalitas",
        title: "Kardinalitas & Normalisasi ERD (1NF - 3NF)",
        topic: "UML/ERD",
        level: "Prinsip",
        summary:
          "Menentukan Primary Key, Foreign Key, serta kardinalitas 1:1, 1:N, dan M:N agar basis data bebas anomali insert, update, dan delete.",
        points: [
          "Relasi Many-to-Many (M:N) wajib dipecah menjadi tabel penghubung (junction table).",
          "Pastikan setiap kolom non-key bergantung penuh pada Primary Key (2NF) dan tidak ada ketergantungan transitif (3NF).",
          "Gunakan tipe data UUID atau BIGINT konsisten antara PK dan FK.",
        ],
        codeTitle: "schema-peminjaman.sql",
        codeLanguage: "sql",
        code: `CREATE TABLE anggota (
  id BIGSERIAL PRIMARY KEY,
  nim VARCHAR(20) UNIQUE NOT NULL,
  nama VARCHAR(120) NOT NULL
);

CREATE TABLE buku (
  id BIGSERIAL PRIMARY KEY,
  isbn VARCHAR(20) UNIQUE NOT NULL,
  judul VARCHAR(200) NOT NULL,
  stok INT NOT NULL CHECK (stok >= 0)
);

CREATE TABLE peminjaman (
  id BIGSERIAL PRIMARY KEY,
  anggota_id BIGINT NOT NULL REFERENCES anggota(id),
  buku_id BIGINT NOT NULL REFERENCES buku(id),
  tgl_pinjam DATE NOT NULL DEFAULT CURRENT_DATE,
  tgl_kembali DATE
);`,
      },
      {
        id: "uml-sequence-flow",
        title: "Alur Sequence Diagram Request-Response Web",
        topic: "UML/ERD",
        level: "Prosedural",
        summary:
          "Memetakan urutan pesan sinkron dan asinkron antar komponen: Client (Browser) → Controller/API Route → Service → Database.",
        points: [
          "Tampilkan lifeline untuk setiap layer arsitektur (UI, API, Service, DB).",
          "Gunakan panah solid untuk request/call dan panah putus-putus untuk response/return.",
          "Sertakan alt-block untuk menangani kondisi sukses (200/201) dan gagal (400/404/500).",
        ],
        codeTitle: "sequence-checkout.mmd",
        codeLanguage: "mermaid",
        code: `sequenceDiagram
  actor User
  participant UI as Next.js Client
  participant API as Route Handler
  participant DB as PostgreSQL
  User->>UI: Klik "Checkout"
  UI->>API: POST /api/orders
  API->>DB: INSERT order + UPDATE stok
  DB-->>API: Order ID
  API-->>UI: 201 Created
  UI-->>User: Tampilkan Invoice`,
      },
    ],
  },
  {
    id: "git-github",
    number: "03",
    topic: "Git & GitHub",
    title: "Version Control (Git & GitHub)",
    subtitle: "Branching Strategy, Conventional Commits, Pull Request & Conflict Resolution",
    description:
      "Mengelola riwayat kode sumber secara profesional dalam tim: dari inisialisasi repositori, isolasi fitur dengan branch, hingga code review dan penyelesaian merge conflict.",
    estimatedTime: "90 Menit",
    lmsTaskUrl: `${BASE_LMS}/mod/assign/view.php?id=103`,
    lmsTaskTitle: "Tugas Praktik 03: Simulasi Feature Branch & Pull Request",
    accentColor: "emerald",
    lessons: [
      {
        id: "git-three-trees",
        title: "Arsitektur 3 Area Git (Working, Staging, Repository)",
        topic: "Git & GitHub",
        level: "Konsep",
        summary:
          "Memahami bagaimana Git melacak perubahan dari Working Directory ke Staging Area (git add) lalu menyimpannya secara permanen sebagai snapshot commit (git commit).",
        points: [
          "Working Directory adalah file lokal yang sedang Anda edit.",
          "Staging Area (.git/index) memilih perubahan mana yang siap masuk ke commit berikutnya.",
          "Local Repository menyimpan seluruh riwayat commit dan pointer branch.",
        ],
        codeTitle: "git-basics.sh",
        codeLanguage: "bash",
        code: `git init
git status
git add src/components/Navbar.tsx
git commit -m "feat(nav): tambahkan navigasi responsif"`,
      },
      {
        id: "git-branching-pr",
        title: "Strategi Feature Branch & Conventional Commits",
        topic: "Git & GitHub",
        level: "Prinsip",
        summary:
          "Jangan pernah commit langsung ke branch main. Isolasi setiap fitur atau perbaikan bug di branch terpisah lalu gabungkan melalui Pull Request.",
        points: [
          "Gunakan prefix commit standar: feat:, fix:, docs:, refactor:, test:, chore:.",
          "Buat branch deskriptif seperti feat/auth-login atau fix/navbar-mobile.",
          "Lakukan self-review diff sebelum membuka Pull Request ke tim.",
        ],
        codeTitle: "git-feature-flow.sh",
        codeLanguage: "bash",
        code: `git checkout -b feat/oop-visualizer
# ... kerjakan perubahan kode ...
git add .
git commit -m "feat(oop): tambah simulasi encapsulation"
git push -u origin feat/oop-visualizer`,
      },
      {
        id: "git-merge-conflict",
        title: "Prosedur Menyelesaikan Merge Conflict",
        topic: "Git & GitHub",
        level: "Prosedural",
        summary:
          "Langkah sistematis saat dua branch mengubah baris yang sama: sinkronisasi main, pilih perubahan yang benar, hapus marker conflict, lalu commit ulang.",
        points: [
          "Tarik pembaruan terbaru dari origin/main sebelum merge.",
          "Cari marker <<<<<<<, =======, dan >>>>>>> di file yang konflik.",
          "Setelah selesai memilih kode final, jalankan git add dan git commit.",
        ],
        codeTitle: "resolve-conflict.sh",
        codeLanguage: "bash",
        code: `git fetch origin
git merge origin/main
# Edit file konflik, hapus marker <<<<<<< ======= >>>>>>>
git add .
git commit -m "chore: resolve merge conflict dengan main"
git push`,
      },
    ],
  },
  {
    id: "web-tim",
    number: "04",
    topic: "Web Tim",
    title: "Pengembangan Aplikasi Web Berbasis Tim",
    subtitle: "Arsitektur Next.js App Router, Kontrak API, Code Review & Deployment Vercel",
    description:
      "Mengintegrasikan seluruh alur rekayasa perangkat lunak ke dalam proyek web kolaboratif: struktur folder modular, kontrak TypeScript, environment variables, dan CI/CD ke Vercel.",
    estimatedTime: "120 Menit",
    lmsTaskUrl: `${BASE_LMS}/mod/assign/view.php?id=104`,
    lmsTaskTitle: "Tugas Praktik 04: Kolaborasi Proyek Web & Deploy Vercel",
    accentColor: "amber",
    lessons: [
      {
        id: "web-app-router",
        title: "Modularisasi Komponen & App Router Next.js",
        topic: "Web Tim",
        level: "Konsep",
        summary:
          "Memisahkan Server Component dan Client Component secara tepat agar bundel JavaScript tetap ringan dan tim dapat bekerja paralel tanpa saling menimpa file.",
        points: [
          "Gunakan Server Component secara default untuk halaman statis dan pengambilan data.",
          "Tambahkan 'use client' hanya pada komponen yang membutuhkan state atau event browser.",
          "Simpan tipe data dan seed lokal di src/data/ agar frontend tidak terblokir backend.",
        ],
        codeTitle: "src/app/api/health/route.ts",
        codeLanguage: "typescript",
        code: `import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "trpl-devhub",
    timestamp: new Date().toISOString(),
  });
}`,
      },
      {
        id: "web-env-security",
        title: "Manajemen Environment Variables & Kontrak Tim",
        topic: "Web Tim",
        level: "Prinsip",
        summary:
          "Kredensial seperti Supabase URL/Key dan API secret tidak boleh di-hardcode atau di-commit ke Git. Gunakan .env.local dan dokumentasikan di .env.example.",
        points: [
          "Prefix NEXT_PUBLIC_ hanya untuk variabel yang aman diekspos ke browser.",
          "Pastikan .env.local terdaftar di .gitignore.",
          "Sediakan fallback data lokal jika layanan opsional (seperti Supabase) belum dikonfigurasi.",
        ],
        codeTitle: "src/lib/supabaseClient.ts",
        codeLanguage: "typescript",
        code: `export interface TeamProject {
  id: string;
  title: string;
  members: string[];
  repoUrl: string;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}`,
      },
      {
        id: "web-ci-vercel",
        title: "Checklist Code Review & Deployment ke Vercel",
        topic: "Web Tim",
        level: "Prosedural",
        summary:
          "Sebelum merge ke main dan deploy otomatis ke Vercel, tim wajib menjalankan lint, typecheck, dan production build lokal.",
        points: [
          "Jalankan npm run lint dan npm run build untuk mendeteksi error TypeScript lebih awal.",
          "Gunakan Preview Deployment Vercel pada setiap Pull Request untuk uji UI lintas perangkat.",
          "Verifikasi seluruh tautan eksternal dan aset statis (/public/game/index.html).",
        ],
        codeTitle: "pre-deploy-check.sh",
        codeLanguage: "bash",
        code: `npm run lint
npx tsc --noEmit
npm run build`,
      },
    ],
  },
];
