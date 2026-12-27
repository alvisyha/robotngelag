"use client";

import { useState, type FormEvent } from "react";
import { SERVICES, buildWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./RobotMascot";

export function WhatsAppContact() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      `Halo Robot Ngelag!`,
      name.trim() ? `Nama: ${name.trim()}` : null,
      `Layanan: ${topic}`,
      notes.trim()
        ? `Detail Tugas: ${notes.trim()}`
        : `Detail Tugas: Saya ingin konsultasi mengenai pendampingan tugas kuliah.`,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="bg-[#f1f6fd]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-3xl border border-sky-100 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Konsultasi WhatsApp Cepat
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              Diskusikan tugasmu sebelum <em>deadline</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Gk perlu ngisi formulir panjang-panjang. Tulis kebutuhan tugasmu secara singkat di
              sini dan chat WhatsApp tim kami.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-slate-600">
              <div className="flex items-center gap-2.5">
                <span className="font-semibold text-slate-900">Jam Layanan:</span>
                <span>Senin – Sabtu, 09.00 – 21.00 WIB</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="font-semibold text-slate-900">Respon:</span>
                <span>Biasanya di bawah 15 menit</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="wa-name" className="block text-xs font-semibold text-slate-700">
                  Nama Kamu
                </label>
                <input
                  id="wa-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="mis. Nadia"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
                />
              </div>

              <div>
                <label htmlFor="wa-topic" className="block text-xs font-semibold text-slate-700">
                  Pilih Layanan
                </label>
                <select
                  id="wa-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Konsultasi Tugas Khusus">Konsultasi Tugas Khusus</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="wa-notes" className="block text-xs font-semibold text-slate-700">
                Ceritakan Kebutuhan Tugasmu
              </label>
              <textarea
                id="wa-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Sebutkan mata kuliah, jenis tugas (makalah/riset/slide), dan tenggat waktunya..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Membuka WhatsApp dengan pesan siap kirim. Privasi &amp; data terjaga.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-600 hover:shadow"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Kirim lewat WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl("Halo Robot Ngelag! Saya mau tanya seputar bantuan tugas kuliah.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat dengan Robot Ngelag di WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-transform hover:scale-105 hover:bg-emerald-600"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Chat di WhatsApp</span>
    </a>
  );
}
