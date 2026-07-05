import { useState } from 'react';
import { programDay, useApp } from '../context/AppContext';
import { MORNING_ITEM_COUNT } from '../lib/db';
import type { GratitudeItem } from '../lib/db';
import MicButton, { speechSupported } from '../components/MicButton';

export default function MorningRitual() {
  const { currentDayNumber, days, saveMorningItem, completeMorning, setScreen } =
    useApp();
  const program = programDay(currentDayNumber);
  const record = days.get(currentDayNumber);

  const [items, setItems] = useState<GratitudeItem[]>(() =>
    record
      ? record.morning.items.map((it) => ({ ...it }))
      : Array.from({ length: MORNING_ITEM_COUNT }, () => ({
          grateful: '',
          because: '',
        })),
  );
  const [celebrating, setCelebrating] = useState(false);

  const alreadyDone = Boolean(record?.morning.completedAt);
  const filled = items.filter((it) => it.grateful.trim() !== '').length;
  const allFilled = filled === MORNING_ITEM_COUNT;

  const updateItem = (index: number, patch: Partial<GratitudeItem>) => {
    setItems((prev) =>
      prev.map((it, i) => (i === index ? { ...it, ...patch } : it)),
    );
  };

  const handleBlur = (index: number) => {
    saveMorningItem(currentDayNumber, index, items[index]);
  };

  // Giọng nói: nối vào nội dung sẵn có của trường và lưu ngay (không có blur).
  const applySpeech = (index: number, field: keyof GratitudeItem, text: string) => {
    const current = items[index];
    const existing = current[field].trimEnd();
    const merged = { ...current, [field]: existing ? `${existing} ${text}` : text };
    setItems((prev) => prev.map((it, i) => (i === index ? merged : it)));
    saveMorningItem(currentDayNumber, index, merged);
  };

  const handleComplete = () => {
    completeMorning(currentDayNumber);
    setCelebrating(true);
    setTimeout(() => setScreen('home'), 1800);
  };

  if (celebrating) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center">
        <div className="animate-celebrate">
          <p className="text-6xl">🎉</p>
          <p className="mt-4 text-2xl font-bold text-accent-700">
            Tuyệt vời!
          </p>
          <p className="mt-2 text-base text-stone-600">
            Bạn đã hoàn thành 10 điều biết ơn sáng nay.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 pb-32 pt-6">
      <header className="mb-4">
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="mb-3 text-base font-medium text-accent-700"
        >
          ← Trang chủ
        </button>
        <h1 className="text-xl font-bold text-stone-800">🌅 Nghi thức sáng</h1>
        <p className="mt-2 text-base italic leading-relaxed text-stone-600">
          {program.morningPrompt}
        </p>
        {speechSupported && (
          <p className="mt-2 text-xs text-stone-400">
            🎤 Bạn có thể đọc thay vì gõ — giọng nói được nhận diện qua dịch vụ
            của trình duyệt.
          </p>
        )}
      </header>

      <div className="sticky top-0 z-10 -mx-5 bg-accent-50/95 px-5 py-3 backdrop-blur">
        <div className="flex items-center justify-between text-sm font-semibold text-accent-800">
          <span>Tiến độ</span>
          <span>
            {filled}/{MORNING_ITEM_COUNT}
          </span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-accent-200">
          <div
            className="h-full rounded-full bg-accent-600 transition-all duration-300"
            style={{ width: `${(filled / MORNING_ITEM_COUNT) * 100}%` }}
          />
        </div>
      </div>

      <ol className="mt-4 space-y-4">
        {items.map((item, i) => (
          <li key={i} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="mb-2 text-sm font-bold text-accent-600">{i + 1}.</p>
            <label className="block">
              <span className="text-sm font-medium text-stone-700">
                Tôi biết ơn về...
              </span>
              <span className="relative mt-1 block">
                <input
                  type="text"
                  value={item.grateful}
                  onChange={(e) => updateItem(i, { grateful: e.target.value })}
                  onBlur={() => handleBlur(i)}
                  placeholder="điều bạn biết ơn"
                  className="w-full rounded-xl border border-stone-200 py-2.5 pl-3 pr-11 text-base text-stone-800 focus:border-accent-500 focus:outline-none"
                />
                <MicButton onText={(t) => applySpeech(i, 'grateful', t)} />
              </span>
            </label>
            <label className="mt-3 block">
              <span className="text-sm font-medium text-stone-700">bởi vì...</span>
              <span className="relative mt-1 block">
                <input
                  type="text"
                  value={item.because}
                  onChange={(e) => updateItem(i, { because: e.target.value })}
                  onBlur={() => handleBlur(i)}
                  placeholder="lý do khiến bạn biết ơn"
                  className="w-full rounded-xl border border-stone-200 py-2.5 pl-3 pr-11 text-base text-stone-800 focus:border-accent-500 focus:outline-none"
                />
                <MicButton onText={(t) => applySpeech(i, 'because', t)} />
              </span>
            </label>
          </li>
        ))}
      </ol>

      <div className="fixed inset-x-0 bottom-0 bg-gradient-to-t from-accent-50 via-accent-50/95 to-transparent px-5 pb-6 pt-8">
        <div className="mx-auto max-w-md">
          <button
            type="button"
            onClick={handleComplete}
            disabled={!allFilled || alreadyDone}
            className="w-full rounded-xl bg-accent-600 py-3.5 text-base font-semibold text-white shadow-sm active:bg-accent-700 disabled:opacity-40"
          >
            {alreadyDone ? '✓ Đã hoàn thành' : `Hoàn thành (${filled}/${MORNING_ITEM_COUNT})`}
          </button>
        </div>
      </div>
    </div>
  );
}
