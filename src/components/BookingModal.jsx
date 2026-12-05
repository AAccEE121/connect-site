import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';

export default function BookingModal({ isOpen, initialData, onClose }) {
  const [category, setCategory] = useState('plumbing');
  const [issue, setIssue] = useState('');
  const [urgency, setUrgency] = useState('emergency');
  const [zip, setZip] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setCategory(initialData?.category || 'plumbing');
      setIssue(initialData?.issue || '');
      setUrgency(initialData?.urgency || 'today');
      setZip(initialData?.zip || '');
      setSubmittedRef(null);
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const selectedService =
    SERVICE_CATEGORIES.find((s) => s.id === category) || SERVICE_CATEGORIES[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = `KC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(randomCode);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 cursor-pointer rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          aria-label="Затвори прозорец за закажување"
        >
          <X className="h-5 w-5" />
        </button>

        {!submittedRef ? (
          <>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
              <Sparkles className="h-3.5 w-3.5" />
              Брзо испраќање на мајстор
            </div>
            <h2
              id="booking-modal-title"
              className="font-display mt-3 text-2xl font-extrabold text-slate-900"
            >
              {initialData?.proName
                ? `Побарај понуда од ${initialData.proName}`
                : 'Поврзи се со проверен мајстор'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Опишете го проблемот за да добиете ориентирна цена и термин за пристигнување.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Категорија на услуга
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                >
                  {SERVICE_CATEGORIES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.estimateRange})
                    </option>
                  ))}
                </select>
              </div>

              {/* Issue Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Опишете го проблемот
                </label>
                <textarea
                  rows={2}
                  required
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  placeholder="Пр. Капе вода од бакарната цевка под кујнскиот мијалник..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Колку е итно?
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {[
                    { id: 'emergency', label: 'Итно', sub: 'До 1 час' },
                    { id: 'today', label: 'Денес / 48ч', sub: 'Приоритетно' },
                    { id: 'flexible', label: 'Флексибилно', sub: 'Оваа недела' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setUrgency(opt.id)}
                      className={`cursor-pointer rounded-xl border p-2.5 text-left transition-all ${
                        urgency === opt.id
                          ? 'border-orange-500 bg-orange-50 text-orange-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-xs font-bold">{opt.label}</span>
                      <span className="block text-[11px] text-slate-500">{opt.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact & Location */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Вашето име
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Александар Николов"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Телефонски број
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="070 123 456"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Град / Населба
                  </label>
                  <input
                    type="text"
                    required
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="Карпош, Скопје"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-3 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Live Estimate Box */}
              <div className="flex items-center justify-between rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-3">
                <div>
                  <span className="block text-[11px] font-semibold text-teal-800 uppercase">
                    Ориентирна цена
                  </span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {selectedService.estimateRange}
                  </span>
                </div>
                <div className="text-right text-xs text-teal-800">
                  <span className="flex items-center justify-end gap-1 font-semibold">
                    <Clock className="h-3.5 w-3.5" />
                    Просек: {selectedService.avgResponse}
                  </span>
                  <span>Без наплата до одобрување</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-slate-900 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-orange-600 active:scale-[0.99]"
              >
                Потврди барање и добиј термин
              </button>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-700">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h3 className="font-display mt-5 text-2xl font-extrabold text-slate-900">
              Барањето е потврдено!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Ви благодариме,{' '}
              <span className="font-semibold text-slate-900">{name || 'почитувани'}</span>. Ги
              известивме најдобрите специјалисти за{' '}
              <span className="font-semibold text-slate-900">{selectedService.name}</span> во{' '}
              <span className="font-semibold text-slate-900">{zip}</span>.
            </p>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F9F8F6] p-4 text-left text-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <span className="text-slate-500">Број на барање</span>
                <span className="font-mono font-bold text-slate-900">{submittedRef}</span>
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <MapPin className="h-4 w-4 text-orange-600" />
                  Проблем
                </span>
                <span className="max-w-[60%] truncate font-medium text-slate-900">{issue}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-teal-600" />
                  Заштита
                </span>
                <span className="font-medium text-teal-700">1 година Kralev гаранција</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full cursor-pointer rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Затвори
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
