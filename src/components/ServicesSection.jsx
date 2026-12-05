import {
  ArrowUpRight,
  Clock,
  Droplets,
  Hammer,
  Home,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';

const ICON_MAP = {
  Droplets,
  Home,
  Zap,
  Wind,
  Hammer,
  Wrench,
};

export default function ServicesSection({ onSelectCategory }) {
  return (
    <section id="services" className="border-t border-slate-200/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-orange-600 uppercase">
              Специјалности за домот
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              За секој проблем дома, една сигурна мрежа
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Изберете категорија за да видите ориентирни цени, просечно време на одговор и
            достапни проверени мајстори во вашата околина.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || Wrench;
            return (
              <div
                key={service.id}
                onClick={() => onSelectCategory(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCategory(service);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F9F8F6] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:bg-white hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${service.accent}`}
                    >
                      <IconComponent className="h-6 w-6" />
                    </div>
                    {service.emergencyAvailable ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-100/80 px-2.5 py-1 text-[11px] font-semibold text-orange-800">
                        <Clock className="h-3 w-3" />
                        ~{service.avgResponse}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/70 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        {service.avgResponse}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-slate-900">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.commonIssues.map((issue) => (
                      <li
                        key={issue}
                        className="flex items-center gap-2 text-xs font-medium text-slate-600"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Ориентирна цена
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {service.estimateRange}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-orange-600 transition-transform group-hover:translate-x-0.5">
                    Закажи мајстор
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
