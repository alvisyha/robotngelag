"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/data/site";
import { RobotLogoMark, WhatsAppIcon } from "./RobotMascot";

const NAV_LINKS = [
  { label: "Layanan", href: "#services" },
  { label: "Harga", href: "#pricing" },
  { label: "Testimoni", href: "#testimonials" },
  { label: "Kontak", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
        >
          <RobotLogoMark className="h-9 w-9" />
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight">Robot Ngelag</span>
            <span className="block text-[11px] font-medium text-sky-600">Asisten Tugas &amp; Riset</span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-sky-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={buildWhatsAppUrl("Halo Robot Ngelag! Saya mau konsultasi tentang bantuan tugas kuliah.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-600 hover:shadow"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Chat WhatsApp
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Buka menu navigasi"
        >
          {mobileOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl("Halo Robot Ngelag! Saya mau konsultasi tentang bantuan tugas kuliah.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat di WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
