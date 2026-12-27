import { buildWhatsAppUrl } from "@/data/site";
import { RobotMascotIllustration, WhatsAppIcon } from "./RobotMascot";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f1f6fd] via-[#fafcff] to-[#fafcff] pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Cahaya dekoratif lembut */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-sky-200/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-sky-700 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Pendamping Penulisan Akademik, Presentasi &amp; Riset
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Tugas kuliah numpuk?{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              Deadline udah deket?
            </span>{" "}
            Robot Ngelag solusinya!
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Ngerjain mager, pikiran mentok, revisi numpuk, atau presentasi belum siap? Yuk, bikin urusan kuliahmu jadi lebih gampang bersama Robot Ngelag!
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl("Halo Robot Ngelag! Saya butuh bantuan untuk tugas kuliah saya.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-600"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Konsultasi di WhatsApp
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50/50 hover:text-sky-700"
            >
              Lihat Layanan &amp; Harga
            </a>
          </div>

          {/* Metrik kepercayaan */}
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200/80 pt-7 sm:max-w-lg">
            <div>
              <dt className="text-xs font-medium text-slate-500">Rata-rata Balas</dt>
              <dd className="mt-1 text-xl font-bold text-slate-900">&lt; 15 mnt</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Tugas Terbantu</dt>
              <dd className="mt-1 text-xl font-bold text-slate-900">250+</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">Kepuasan Klien</dt>
              <dd className="mt-1 text-xl font-bold text-slate-900">4,9 / 5</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <RobotMascotIllustration />
        </div>
      </div>
    </section>
  );
}
