import { ShieldCheck, Star, Wrench } from 'lucide-react';
import { HOMEOWNER_REVIEWS } from '../data/services';

export default function ReviewsAndGuarantee({ onOpenBooking }) {
  return (
    <section id="reviews" className="bg-[#F9F8F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-orange-600 uppercase">
            Искуства од клиенти
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Реални поправки, без неизвесност
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOMEOWNER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-800">
                  <Wrench className="h-3.5 w-3.5" />
                  {review.issue}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  „{review.quote}“
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-bold text-slate-900">{review.author}</p>
                <p className="text-xs text-slate-500">
                  {review.location} • Мајстор: {review.proName}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Kralev Protection Guarantee Banner */}
        <div className="mt-16 overflow-hidden rounded-3xl bg-slate-900 px-6 py-10 text-white shadow-xl sm:px-12 sm:py-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-300">
                <ShieldCheck className="h-4 w-4" />
                Kralev Connect Заштитна Гаранција
              </div>
              <h3 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">
                Секоја поправка е покриена со 12 месеци гаранција.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Плаќате откако ќе ја проверите завршената работа. Доколку нешто не е во ред со
                изведбата, испраќаме друг специјалист без дополнителен трошок.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking({ urgency: 'emergency' })}
              className="shrink-0 cursor-pointer rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-orange-500 active:scale-[0.98]"
            >
              Закажи заштитена поправка
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
