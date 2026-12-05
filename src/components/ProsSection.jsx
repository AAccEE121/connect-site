import { BadgeCheck, Calendar, Clock, ShieldCheck, Star } from 'lucide-react';
import { VERIFIED_PROS } from '../data/services';

const FILTER_TABS = [
  { id: 'all', label: 'Сите дејности' },
  { id: 'plumbing', label: 'Водовод' },
  { id: 'roofing', label: 'Кровови' },
  { id: 'electrical', label: 'Електрика' },
  { id: 'hvac', label: 'Климатизација' },
  { id: 'carpentry', label: 'Столарија' },
];

export default function ProsSection({ activeFilter, onFilterChange, onBookPro }) {
  const filteredPros =
    activeFilter === 'all'
      ? VERIFIED_PROS
      : VERIFIED_PROS.filter((pro) => pro.category === activeFilter);

  return (
    <section id="pros" className="border-t border-slate-200/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-orange-600 uppercase">
              Проверена мрежа
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Запознајте ги најдобрите мајстори на Kralev Connect
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Секој специјалист поминува низ проверка на лиценца, осигурување од одговорност и
              историја на завршени интервенции.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-[#F9F8F6] text-slate-600 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPros.map((pro) => (
            <article
              key={pro.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9F8F6] p-6 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-base font-bold ${pro.avatarBg}`}
                    >
                      {pro.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {pro.name}
                        </h3>
                        <BadgeCheck className="h-4 w-4 text-teal-600" aria-label="Проверен мајстор" />
                      </div>
                      <p className="text-xs font-medium text-slate-500">{pro.company}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {pro.categoryLabel}
                  </span>
                </div>

                {/* Rating & Stats */}
                <div className="mt-5 flex items-center gap-4 border-y border-slate-200/80 py-3 text-xs">
                  <div className="flex items-center gap-1 font-semibold text-slate-900">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {pro.rating}
                    <span className="font-normal text-slate-500">({pro.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600">
                    <Clock className="h-3.5 w-3.5 text-orange-600" />
                    {pro.responseTime}
                  </div>
                  <div className="ml-auto font-semibold text-slate-900">
                    Од {pro.startingRate}
                  </div>
                </div>

                {/* Specialties */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pro.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200/80"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-teal-700">
                  <Calendar className="h-3.5 w-3.5" />
                  {pro.nextSlot}
                </div>
                <button
                  type="button"
                  onClick={() => onBookPro(pro)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-orange-600 active:scale-[0.98]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Побарај понуда
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
