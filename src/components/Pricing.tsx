import { PRICING_TIERS, buildWhatsAppUrl } from "@/data/site";
import { WhatsAppIcon } from "./RobotMascot";

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#f1f6fd]/70 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
            Estimasi Harga Transparan
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Harga mulai dari tiap layanan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Tarif awal yang jelas dan ramah mahasiswa. Biaya akhir menyesuaikan beban pengerjaan,
            tingkat kompleksitas, dan tenggat waktu tugasmu.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.highlighted);
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-3xl p-6 transition-all ${
                  isPopular
                    ? "border-2 border-sky-500 bg-white shadow-xl shadow-sky-500/10"
                    : "border border-slate-200/90 bg-white shadow-xs"
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3.5 right-5 rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white shadow-xs">
                    {tier.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-base font-bold text-slate-900">{tier.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {tier.description}
                  </p>

                  <div className="mt-5">
                    <span className="block text-[11px] font-semibold uppercase tracking-wide text-sky-600">
                      {tier.priceLabel}
                    </span>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold tracking-tight text-slate-900">
                        {tier.price}
                      </span>
                      <span className="text-xs font-medium text-slate-500">/ {tier.period}</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                          <svg className="h-2.5 w-2.5" viewBox="0 0 20 20" fill="currentColor">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(tier.whatsappPrompt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                    isPopular
                      ? "bg-emerald-500 text-white shadow-sm hover:bg-emerald-600"
                      : "border border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {tier.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>

        {/* Penawaran khusus & transparansi biaya akhir */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-sky-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              Butuh penawaran khusus atau gabungan beberapa layanan?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Harga akhir bersifat fleksibel dan ditentukan berdasarkan{" "}
              <span className="font-semibold text-slate-800">beban pengerjaan</span> (jumlah
              halaman atau slide),{" "}
              <span className="font-semibold text-slate-800">tingkat kompleksitas</span> materi,
              serta <span className="font-semibold text-slate-800">tenggat waktu (deadline)</span>.
              Ceritakan detail tugasmu untuk mendapatkan estimasi yang adil sebelum mulai.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              "Halo Robot Ngelag! Saya ingin konsultasi penawaran custom. Berikut detail tugas saya (jenis layanan, jumlah halaman/slide, dan deadline):"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-600 hover:shadow"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Konsultasi Penawaran Custom
          </a>
        </div>
      </div>
    </section>
  );
}
