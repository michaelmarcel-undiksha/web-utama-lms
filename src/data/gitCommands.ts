export interface GitStep {
  id: string;
  phase: string;
  title: string;
  summary: string;
  command: string;
  tip: string;
}

export interface GitCheatsheetGroup {
  category: string;
  items: {
    command: string;
    description: string;
  }[];
}

export const GIT_WORKFLOW_STEPS: GitStep[] = [
  {
    id: "init",
    phase: "01",
    title: "Inisialisasi & Kloning Repositori",
    summary:
      "Mulai proyek baru secara lokal dengan git init atau salin repositori tim dari GitHub menggunakan git clone.",
    command: "git clone https://github.com/trpl-undiksha/web-project.git && cd web-project",
    tip: "Pastikan file .gitignore sudah ada sebelum commit pertama agar node_modules dan .env tidak ikut terunggah.",
  },
  {
    id: "branch",
    phase: "02",
    title: "Buat Feature Branch Terisolasi",
    summary:
      "Selalu kerjakan fitur atau perbaikan bug di branch baru agar branch main tetap stabil dan siap deploy.",
    command: "git checkout -b feat/halaman-modul",
    tip: "Gunakan penamaan branch yang jelas: feat/..., fix/..., docs/..., atau refactor/....",
  },
  {
    id: "commit",
    phase: "03",
    title: "Stage & Conventional Commit",
    summary:
      "Periksa perubahan dengan git status, masukkan ke staging area, lalu simpan dengan pesan commit yang terstruktur.",
    command: 'git add . && git commit -m "feat(modules): tambah filter tingkat kesulitan"',
    tip: "Pesan commit yang baik menjelaskan apa yang berubah dan mengapa, bukan sekadar 'update kode'.",
  },
  {
    id: "pr",
    phase: "04",
    title: "Push & Buka Pull Request (PR)",
    summary:
      "Unggah branch lokal ke GitHub lalu ajukan Pull Request ke branch main untuk ditinjau rekan tim.",
    command: "git push -u origin feat/halaman-modul",
    tip: "Sertakan ringkasan perubahan, screenshot UI, dan hasil npm run build pada deskripsi PR.",
  },
  {
    id: "conflict",
    phase: "05",
    title: "Sinkronisasi & Resolusi Merge Conflict",
    summary:
      "Jika branch main sudah bergerak lebih dulu dan terjadi konflik baris kode, tarik main ke branch Anda dan selesaikan secara lokal.",
    command: "git fetch origin && git merge origin/main",
    tip: "Hapus seluruh marker <<<<<<< HEAD, =======, dan >>>>>>> sebelum menjalankan git add & git commit.",
  },
  {
    id: "review",
    phase: "06",
    title: "Code Review & Squash/Merge",
    summary:
      "Setelah rekan tim menyetujui PR dan seluruh cek CI/CD lulus, gabungkan PR ke main dan hapus branch fitur.",
    command: "git checkout main && git pull origin main && git branch -d feat/halaman-modul",
    tip: "Biasakan menghapus branch fitur yang sudah di-merge agar daftar branch repositori tetap bersih.",
  },
];

export const GIT_CHEATSHEET: GitCheatsheetGroup[] = [
  {
    category: "Setup & Status Harian",
    items: [
      { command: "git status", description: "Melihat file yang dimodifikasi & status staging" },
      { command: "git diff", description: "Melihat detail perubahan baris sebelum git add" },
      { command: "git log --oneline --graph -n 10", description: "Riwayat 10 commit terakhir dengan grafik branch" },
    ],
  },
  {
    category: "Branching & Switching",
    items: [
      { command: "git branch -a", description: "Daftar seluruh branch lokal dan remote" },
      { command: "git switch -c feat/nama-fitur", description: "Membuat dan langsung pindah ke branch baru" },
      { command: "git switch main", description: "Kembali ke branch utama (main)" },
    ],
  },
  {
    category: "Sync, Stash & Undo Aman",
    items: [
      { command: "git stash push -m \"wip\"", description: "Simpan sementara perubahan tanpa commit" },
      { command: "git stash pop", description: "Kembalikan perubahan dari stash terbaru" },
      { command: "git restore <file>", description: "Batalkan perubahan lokal pada file tertentu" },
    ],
  },
];
