export interface CardinalityRelation {
  from: string;
  to: string;
  cardinality: "1:1" | "1:N" | "M:N";
  fkColumn: string;
  explanation: string;
}

export interface DiagramCaseStudy {
  id: string;
  title: string;
  category: "ERD" | "UML Class" | "UML Use Case";
  domain: string;
  summary: string;
  embedTool: "Draw.io" | "Lucidchart";
  embedUrl: string;
  externalUrl: string;
  entities: {
    name: string;
    pk: string;
    attributes: string[];
  }[];
  relations: CardinalityRelation[];
  sqlPreview: string;
}

export const DIAGRAM_CASE_STUDIES: DiagramCaseStudy[] = [
  {
    id: "sistem-peminjaman-buku",
    title: "Sistem Peminjaman Perpustakaan Kampus",
    category: "ERD",
    domain: "Akademik & Perpustakaan",
    summary:
      "Studi kasus perancangan basis data peminjaman buku dengan pemecahan relasi M:N antara Anggota dan Buku melalui tabel transaksi Peminjaman & Detail Peminjaman.",
    embedTool: "Draw.io",
    embedUrl: "https://viewer.diagrams.net/?tags=%7B%7D&highlight=0000ff&layers=1&nav=1#R",
    externalUrl: "https://app.diagrams.net/",
    entities: [
      {
        name: "Anggota",
        pk: "id_anggota",
        attributes: ["nim (UNIQUE)", "nama_lengkap", "prodi", "email", "status_aktif"],
      },
      {
        name: "Peminjaman",
        pk: "id_pinjam",
        attributes: ["id_anggota (FK)", "tgl_pinjam", "tgl_jatuh_tempo", "status"],
      },
      {
        name: "Detail_Pinjam",
        pk: "id_detail",
        attributes: ["id_pinjam (FK)", "id_buku (FK)", "tgl_kembali", "denda"],
      },
      {
        name: "Buku",
        pk: "id_buku",
        attributes: ["isbn (UNIQUE)", "judul", "penulis", "stok_tersedia"],
      },
    ],
    relations: [
      {
        from: "Anggota",
        to: "Peminjaman",
        cardinality: "1:N",
        fkColumn: "Peminjaman.id_anggota → Anggota.id_anggota",
        explanation:
          "Satu anggota dapat melakukan banyak transaksi peminjaman, namun setiap transaksi peminjaman dimiliki oleh tepat satu anggota.",
      },
      {
        from: "Peminjaman",
        to: "Detail_Pinjam",
        cardinality: "1:N",
        fkColumn: "Detail_Pinjam.id_pinjam → Peminjaman.id_pinjam",
        explanation:
          "Satu transaksi peminjaman dapat mencakup beberapa judul buku sekaligus.",
      },
      {
        from: "Buku",
        to: "Detail_Pinjam",
        cardinality: "1:N",
        fkColumn: "Detail_Pinjam.id_buku → Buku.id_buku",
        explanation:
          "Memecah relasi M:N antara Peminjaman dan Buku sehingga riwayat pengembalian per eksemplar tercatat akurat.",
      },
    ],
    sqlPreview: `SELECT a.nama_lengkap, b.judul, p.tgl_pinjam, d.denda
FROM peminjaman p
JOIN anggota a ON a.id_anggota = p.id_anggota
JOIN detail_pinjam d ON d.id_pinjam = p.id_pinjam
JOIN buku b ON b.id_buku = d.id_buku
WHERE p.status = 'DIPINJAM';`,
  },
  {
    id: "sistem-ecommerce",
    title: "Arsitektur E-Commerce & Checkout",
    category: "ERD",
    domain: "Retail & Transaksi Online",
    summary:
      "Model relasional untuk toko online yang memisahkan entitas Pelanggan, Produk, Keranjang/Pesanan, dan Pembayaran guna menjamin integritas harga historis.",
    embedTool: "Lucidchart",
    embedUrl: "https://lucid.app/documents",
    externalUrl: "https://www.lucidchart.com/",
    entities: [
      {
        name: "Pelanggan",
        pk: "id_pelanggan",
        attributes: ["email (UNIQUE)", "nama", "alamat_kirim", "no_hp"],
      },
      {
        name: "Pesanan",
        pk: "id_pesanan",
        attributes: ["id_pelanggan (FK)", "kode_invoice", "total_bayar", "status_order"],
      },
      {
        name: "Item_Pesanan",
        pk: "id_item",
        attributes: ["id_pesanan (FK)", "id_produk (FK)", "qty", "harga_saat_beli"],
      },
      {
        name: "Pembayaran",
        pk: "id_bayar",
        attributes: ["id_pesanan (FK UNIQUE)", "metode", "status_lunas", "paid_at"],
      },
    ],
    relations: [
      {
        from: "Pelanggan",
        to: "Pesanan",
        cardinality: "1:N",
        fkColumn: "Pesanan.id_pelanggan → Pelanggan.id_pelanggan",
        explanation:
          "Satu pelanggan dapat membuat banyak pesanan sepanjang waktu.",
      },
      {
        from: "Pesanan",
        to: "Pembayaran",
        cardinality: "1:1",
        fkColumn: "Pembayaran.id_pesanan (UNIQUE FK) → Pesanan.id_pesanan",
        explanation:
          "Setiap pesanan berpasangan dengan tepat satu catatan pembayaran final (constraint UNIQUE pada FK).",
      },
      {
        from: "Pesanan",
        to: "Item_Pesanan",
        cardinality: "1:N",
        fkColumn: "Item_Pesanan.id_pesanan → Pesanan.id_pesanan",
        explanation:
          "Menyimpan snapshot harga_saat_beli agar perubahan harga katalog di masa depan tidak mengubah total invoice lama.",
      },
    ],
    sqlPreview: `SELECT o.kode_invoice, SUM(i.qty * i.harga_saat_beli) AS subtotal
FROM pesanan o
JOIN item_pesanan i ON i.id_pesanan = o.id_pesanan
GROUP BY o.kode_invoice;`,
  },
  {
    id: "uml-akademik-krs",
    title: "Class Diagram Sistem Pengisian KRS",
    category: "UML Class",
    domain: "Sistem Informasi Akademik",
    summary:
      "Pemodelan berorientasi objek untuk validasi SKS mahasiswa, jadwal kelas paralel, dan persetujuan Dosen Pembimbing Akademik (PA).",
    embedTool: "Draw.io",
    embedUrl: "https://app.diagrams.net/",
    externalUrl: "https://app.diagrams.net/",
    entities: [
      {
        name: "Mahasiswa",
        pk: "nim",
        attributes: ["-ipkSemesterLalu: number", "+ajukanKRS(): void", "+cekMaksSKS(): number"],
      },
      {
        name: "KartuRencanaStudi",
        pk: "idKRS",
        attributes: ["-semester: string", "-statusValidasi: boolean", "+tambahMataKuliah()"],
      },
      {
        name: "MataKuliah",
        pk: "kodeMK",
        attributes: ["+namaMK: string", "+sks: number", "+cekPrasyarat(): boolean"],
      },
      {
        name: "DosenPA",
        pk: "nidn",
        attributes: ["+namaDosen: string", "+setujuiKRS(krs): void"],
      },
    ],
    relations: [
      {
        from: "Mahasiswa",
        to: "KartuRencanaStudi",
        cardinality: "1:N",
        fkColumn: "Association (1..*)",
        explanation:
          "Setiap mahasiswa memiliki satu KRS aktif per semester yang diajukan.",
      },
      {
        from: "KartuRencanaStudi",
        to: "MataKuliah",
        cardinality: "M:N",
        fkColumn: "Aggregation (◇)",
        explanation:
          "Satu KRS berisi kumpulan MataKuliah yang dipilih, dan satu MataKuliah dapat diambil oleh banyak KRS mahasiswa.",
      },
      {
        from: "DosenPA",
        to: "KartuRencanaStudi",
        cardinality: "1:N",
        fkColumn: "Dependency / Approval",
        explanation:
          "Dosen PA memvalidasi dan mengubah statusValidasi pada KRS mahasiswa bimbingannya.",
      },
    ],
    sqlPreview: `// Validasi batas SKS pada Class Mahasiswa
public cekMaksSKS(): number {
  if (this.ipkSemesterLalu >= 3.0) return 24;
  if (this.ipkSemesterLalu >= 2.5) return 21;
  return 18;
}`,
  },
];
