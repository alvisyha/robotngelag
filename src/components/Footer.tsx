import { RobotLogoMark } from "./RobotMascot";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-sm text-slate-500 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <RobotLogoMark className="h-8 w-8" />
          <div>
            <span className="font-bold text-slate-900">Robot Ngelag</span>
            <span className="ml-2 text-xs text-slate-500">Pendamping Tugas Kuliah &amp; Riset</span>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-6" aria-label="Navigasi footer">
          <a href="#services" className="hover:text-sky-600 transition-colors">
            Layanan
          </a>
          <a href="#pricing" className="hover:text-sky-600 transition-colors">
            Harga
          </a>
          <a href="#testimonials" className="hover:text-sky-600 transition-colors">
            Testimoni
          </a>
          <a href="#contact" className="hover:text-sky-600 transition-colors">
            Kontak
          </a>
        </nav>

        <p className="text-xs text-slate-400">
          &copy; {new Date().getFullYear()} Robot Ngelag. Rapi, terarah &amp; tepat waktu.
        </p>
      </div>
    </footer>
  );
}
