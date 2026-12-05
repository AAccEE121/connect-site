import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { QUICK_ISSUES } from '../data/services';

export default function Hero({ onQuickMatch }) {
  const [issueText, setIssueText] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('plumbing');

  const handleSubmit = (e) => {
    e.preventDefault();
    onQuickMatch({
      issue: issueText.trim() || 'Протекување на цевка или општа домашна поправка',
      zip: zipCode.trim() || '1000 Скопје',
      category: selectedCategory,
    });
  };

  const handleQuickPick = (item) => {
    setIssueText(item.query);
    setSelectedCategory(item.category);
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16">
      {/* Subtle ambient background accents */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-orange-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-teal-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & Interactive Matcher */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-orange-800">
              <Sparkles className="h-3.5 w-3.5 text-orange-600" />
              Брзо поврзување • Јасни цени • 1 година гаранција
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]">
              Домашни поправки, во раце на{' '}
              <span className="relative inline-block text-orange-600">
                проверени мајстори.
                <svg
                  className="absolute -bottom-1.5 left-0 w-full text-orange-300"
                  viewBox="0 0 260 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9C65 3 185 2 257 8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Од цевка што протекува под мијалник до оштетен кров или проблем со струја —{' '}
              <strong className="font-semibold text-slate-800">Kralev Connect</strong> ве поврзува
              со лиценцирани и доверливи специјалисти за неколку минути.
            </p>

            {/* Quick-Match Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-lg shadow-slate-900/5 transition-shadow focus-within:shadow-xl focus-within:shadow-orange-900/5"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-2.5 rounded-xl px-3 py-2.5">
                  <Search className="h-5 w-5 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={issueText}
                    onChange={(e) => setIssueText(e.target.value)}
                    placeholder="Што треба да се поправи? (пр. цевка, кров, струја)"
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    aria-label="Опишете го домашниот проблем"
                  />
                </div>

                <div className="hidden h-8 w-px bg-slate-200 sm:block" />

                <div className="flex items-center gap-2 rounded-xl px-3 py-2.5 sm:w-40">
                  <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Град / Населба"
                    maxLength={24}
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    aria-label="Град или поштенски број"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-700 active:scale-[0.98]"
                >
                  Најди мајстор
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Quick Pick Chips */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500">Чести проблеми:</span>
              {QUICK_ISSUES.map((item) => {
                const isActive = issueText === item.query;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleQuickPick(item)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                      isActive
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-4">
              <div>
                <div className="flex items-center gap-1 text-lg font-bold text-slate-900">
                  4.95
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                </div>
                <p className="text-xs text-slate-500">Просечна оценка од клиенти</p>
              </div>
              <div>
                <div className="text-lg font-bold text-slate-900">2.400+</div>
                <p className="text-xs text-slate-500">Проверени мајстори</p>
              </div>
              <div>
                <div className="text-lg font-bold text-slate-900">&lt; 45 мин</div>
                <p className="text-xs text-slate-500">Итно пристигнување</p>
              </div>
              <div>
                <div className="text-lg font-bold text-teal-700">100%</div>
                <p className="text-xs text-slate-500">Гаранција за изведба</p>
              </div>
            </div>
          </div>

          {/* Right column: Editorial Hero Visual + Floating Live Status Card */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-200 shadow-2xl shadow-slate-900/10">
              <img
                src="./hero-pro.jpg"
                alt="Лиценциран водоводџија од Kralev Connect проверува кујнска инсталација"
                className="h-[420px] w-full object-cover sm:h-[490px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />

              {/* Bottom left badge inside image */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/20 bg-slate-900/80 p-3.5 text-white backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-300">Активен повик • Водовод</p>
                    <p className="text-sm font-semibold">Марко Стојановски • Пристигнува за 18 мин</p>
                  </div>
                </div>
                <span className="rounded-full bg-teal-500/20 px-2.5 py-1 text-xs font-semibold text-teal-300">
                  Проверен
                </span>
              </div>
            </div>

            {/* Floating top-right live card */}
            <div className="animate-float-slow absolute -top-4 -right-2 hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-900/10 sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Поврзано за 4 мин</p>
                  <p className="flex items-center gap-1 text-sm font-bold text-slate-900">
                    Проценка спремна
                    <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
