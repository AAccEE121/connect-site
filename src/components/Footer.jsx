import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 ring-1 ring-slate-800">
                <svg className="h-5 w-5" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <path
                    d="M16 32L32 17L48 32"
                    stroke="#EA580C"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 30V47H42V30"
                    stroke="#F8FAFC"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="32" cy="38" r="4" fill="#14B8A6" />
                </svg>
              </div>
              <span className="font-display text-lg font-extrabold text-white">
                Kralev<span className="text-orange-500">Connect</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Ги поврзуваме домаќинствата со лиценцирани и проверени водоводџии, кровни мајстори,
              електричари и сервисери за климатизација — со јасни цени и 12-месечна гаранција.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-orange-500" />
                +389 2 555 0194 (24/7 Дежурен центар)
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-orange-500" />
                pomos@kralevconnect.mk
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-orange-500" />
                Скопје и цела Македонија
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Чести поправки</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-white">
                  Водовод и протекувања
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Кровови и хидроизолација
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Електрика и осигурувачи
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Климатизација и греење
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-white">Итен проблем?</h4>
            <p className="mt-4 text-sm text-slate-400">
              Имате активно протекување или дефект со струја? Побарајте итна интервенција веднаш.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking({ urgency: 'emergency' })}
              className="mt-4 cursor-pointer rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-orange-500"
            >
              Испрати итен мајстор
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Kralev Connect. Сите права се задржани.</p>
          <p>Лиценцирани мајстори • 1 година гаранција за изведба</p>
        </div>
      </div>
    </footer>
  );
}
