export const WHATSAPP_NUMBER = "682227049980";

/**
 * Membuat tautan wa.me dengan pesan awal yang sudah di-encode untuk URL.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  icon: "bolt" | "globe" | "bot" | "shield";
  whatsappPrompt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "academic-writing",
    title: "Ngetik-ngetik (Esai, Makalah, Laporan)",
    tagline: "Esai, makalah & laporan terstruktur",
    description:
      "Pendampingan penyusunan kerangka berpikir, alur argumen, dan penulisan ilmiah yang runtut agar tugasmu tepat sasaran sesuai rubrik dosen.",
    highlights: [
      "Penyusunan outline & tesis argumen",
      "Pendampingan penulisan bab demi bab",
      "Penyelarasan dengan panduan kampus",
    ],
    icon: "bolt",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya mau konsultasi tentang Ngetik-ngetik (Esai, Makalah, Laporan).",
  },
  {
    id: "editing-proofreading",
    title: "Editing & Proofreading",
    tagline: "Bebas typo, rapi & sesuai PUEBI",
    description:
      "Penyuntingan menyeluruh untuk tata bahasa, kejelasan kalimat, konsistensi istilah, serta perapian format sitasi APA, IEEE, maupun Chicago.",
    highlights: [
      "Koreksi EYD/PUEBI & alur paragraf",
      "Perapian sitasi & daftar pustaka",
      "Penyesuaian margin, spasi & heading",
    ],
    icon: "shield",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya butuh layanan Editing & Proofreading untuk tugas saya.",
  },
  {
    id: "presentation-design",
    title: "Desain Presentasi Kuliah",
    tagline: "Slide bersih, visual & siap tampil",
    description:
      "Penyusunan dan perapian slide presentasi untuk tugas kelas, seminar proposal, maupun sidang akhir agar poin utama mudah dipahami audiens.",
    highlights: [
      "Struktur slide ringkas & komunikatif",
      "Visualisasi data, tabel & diagram",
      "Catatan presenter agar tampil percaya diri",
    ],
    icon: "globe",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya tertarik membuat atau merapikan Slide Presentasi Kuliah.",
  },
  {
    id: "research-support",
    title: "Dukungan Riset & Referensi",
    tagline: "Kurasi jurnal & sintesis literatur",
    description:
      "Bantuan menemukan sumber jurnal kredibel, merangkum temuan kunci, dan memetakan landasan teori agar argumen risetmu lebih kuat dan terukur.",
    highlights: [
      "Kurasi jurnal nasional & internasional",
      "Matriks ringkasan literatur terstruktur",
      "Bantuan penyusunan kerangka teori",
    ],
    icon: "bot",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya ingin diskusi tentang layanan Dukungan Riset & Referensi.",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  priceLabel: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  whatsappPrompt: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "academic-writing",
    name: "Ngetik-ngetik (Esai, Makalah, Laporan)",
    badge: "Paling Diminati",
    priceLabel: "Mulai dari",
    price: "Rp35 rb",
    period: "per tugas",
    description:
      "Penyusnanan esai, makalah, atau laporan dari nol hingga terstruktur rapi.",
    features: [
      "Penyusunan outline & tesis argumen",
      "Pendampingan penulisan bab demi bab",
      "Penyelarasan dengan dosen pembimbing",
    ],
    highlighted: true,
    ctaLabel: "Tanya Estimasi",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya ingin tanya estimasi harga untuk Penyusunan Esai, Makalah, Laporan.",
  },
  {
    id: "editing-proofreading",
    name: "Editing & Proofreading",
    priceLabel: "Mulai dari",
    price: "Rp45 rb",
    period: "per dokumen",
    description:
      "Poles tata bahasa sesuai PUEBI, kejelasan kalimat, serta kerapian format sitasi.",
    features: [
      "Koreksi EYD/PUEBI & alur paragraf",
      "Perapian sitasi (APA, IEEE, Chicago)",
      "Penyelarasan margin & daftar pustaka",
    ],
    highlighted: false,
    ctaLabel: "Tanya Estimasi",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya ingin tanya estimasi harga untuk Editing & Proofreading.",
  },
  {
    id: "presentation-design",
    name: "Desain PPT Kuliah",
    priceLabel: "Mulai dari",
    price: "Rp7 rb",
    period: "per slide",
    description:
      "Slide bersih, komunikatif, dan enak dipandang untuk tugas kelas hingga sidang.",
    features: [
      "Struktur slide ringkas & visual",
      "Rapikan tabel, grafik & diagram",
      "Siap revisi cepat sebelum tampil",
    ],
    ctaLabel: "Tanya Estimasi",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya ingin tanya estimasi harga untuk Desain Presentasi Kuliah.",
  },
  {
    id: "research-support",
    name: "Dukungan Riset & Referensi",
    priceLabel: "Mulai dari",
    price: "Rp110 rb",
    period: "per topik",
    description:
      "Kurasi jurnal kredibel dan pemetaan literatur agar landasan teorimu lebih kuat.",
    features: [
      "Kurasi jurnal nasional & internasional",
      "Matriks ringkasan literatur rapi",
      "Bantuan penyusunan proposal",
    ],
    ctaLabel: "Tanya Estimasi",
    whatsappPrompt:
      "Halo Robot Ngelag! Saya ingin tanya estimasi harga untuk Dukungan Riset & Referensi.",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  accentBg: string;
  accentText: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Geston Reksi",
    role: "Mahasiswa Teknik Informatika",
    initials: "AR",
    accentBg: "bg-sky-100",
    accentText: "text-sky-700",
    quote:
      "Mentok banget garap KP, untung bisa joki xixi. Aman, murah, dan terpercaya untuk penyusunan tugas proposal dan laporan. Sidangpun lancar sampai di tahap revisi juga didampingi, mantapp",
  },
  {
    id: "t2",
    name: "Senja Utama",
    role: "Mahasiswa Informatika",
    initials: "RP",
    accentBg: "bg-emerald-100",
    accentText: "text-emerald-700",
    quote:
      "Slide presentasi seminar saya yang tadinya penuh teks disulap jadi ringkas dan enak dilihat. Penjelasan di kelas jadi lebih lancar dan dosen langsung paham poin utamanya.",
  },
  {
    id: "t3",
    name: "Andhika Gusti",
    role: "Mahasiswa Teknik Sipil",
    initials: "CW",
    accentBg: "bg-amber-100",
    accentText: "text-amber-700",
    quote:
      "Sangat terbantu untuk pengerjaan tugas kuliah. Berhubung gaada waktu buat mengerjakan, jadi harus minta bantuan untuk dikerjakan, untungnya cepet dan mudah untuk komunikasinya.",
  },
];
