import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Robot Ngelag — Pendamping Tugas Kuliah, Penulisan Akademik & Riset",
  description:
    "Bimbingan penulisan akademik, editing, proofreading, desain presentasi, dan dukungan riset untuk mahasiswa. Konsultasi cepat dan ramah lewat WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#fafcff] text-slate-900 selection:bg-sky-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
