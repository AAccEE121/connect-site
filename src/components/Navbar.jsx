import { useState } from 'react';
import { Menu, PhoneCall, ShieldCheck, X } from 'lucide-react';

export default function Navbar({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Услуги', href: '#services' },
    { label: 'Како функционира', href: '#how-it-works' },
    { label: 'Проверени мајстори', href: '#pros' },
    { label: 'Искуства', href: '#reviews' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F9F8F6]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <svg className="h-6 w-6" viewBox="0 0 64 64" fill="none" aria-hidden="true">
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
          <div className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-tight text-slate-900">
              Kralev<span className="text-orange-600">Connect</span>
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-slate-500 uppercase">
              ПРОВЕРЕНИ МАЈСТОРИ
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-800">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
            24/7 Итни интервенции
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking({ urgency: 'emergency' })}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-600 hover:shadow-md active:scale-[0.98]"
          >
            <PhoneCall className="h-4 w-4" />
            Најди мајстор
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-200/60 md:hidden"
          aria-label="Отвори мени"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-teal-50 px-3 py-2 text-xs font-medium text-teal-800">
              <ShieldCheck className="h-4 w-4 text-teal-600" />
              Сите мајстори се лиценцирани и проверени
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking({ urgency: 'emergency' });
              }}
              className="mt-1 w-full cursor-pointer rounded-xl bg-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              Најди мајстор веднаш
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
