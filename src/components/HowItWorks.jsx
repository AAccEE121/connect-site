import { Camera, CheckCircle2, MapPin, Shield } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Опишете го проблемот',
    description:
      'Изберете го дефектот (на пр. цевка што протекува или проблем со кров), одберете итност и додадете краток опис за помалку од 30 секунди.',
    icon: Camera,
  },
  {
    step: '02',
    title: 'Поврзете се со проверен мајстор',
    description:
      'Ве спојуваме со лиценцирани локални специјалисти кои ги имаат потребните делови и нудат транспарентни цени однапред.',
    icon: Shield,
  },
  {
    step: '03',
    title: 'Следете доаѓање и гаранција',
    description:
      'Добивате точно време на пристигнување, ја одобрувате конечната понуда пред почеток и добивате 1-годишна гаранција од Kralev Connect.',
    icon: CheckCircle2,
  },
];

export default function HowItWorks({ onOpenBooking }) {
  return (
    <section id="how-it-works" className="bg-[#F9F8F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-orange-600 uppercase">
            Едноставно и транспарентно
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Како функционира Kralev Connect
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Без вртење на десет броеви и чекање со денови за повратен повик.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-slate-200">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenBooking({})}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-all hover:border-orange-400 hover:bg-orange-50 hover:text-orange-800"
          >
            <MapPin className="h-4 w-4 text-orange-600" />
            Провери достапни мајстори во твојата населба
          </button>
        </div>
      </div>
    </section>
  );
}
