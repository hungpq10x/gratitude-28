import { useState } from 'react';
import { TOTAL_DAYS, programDay, useApp } from '../context/AppContext';
import { isDayComplete } from '../lib/db';
import type { DayRecord } from '../lib/db';

type CellStatus = 'both' | 'partial' | 'none' | 'locked';

export default function JournalScreen() {
  const { currentDayNumber, journeyFinished, days } = useApp();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const statusOf = (day: number): CellStatus => {
    if (!journeyFinished && day > currentDayNumber) return 'locked';
    const record = days.get(day);
    if (isDayComplete(record)) return 'both';
    if (record?.morning.completedAt || record?.evening.completedAt) return 'partial';
    return 'none';
  };

  const selectedRecord = selectedDay != null ? days.get(selectedDay) : undefined;

  return (
    <div className="px-5 pb-28 pt-8">
      <h1 className="text-2xl font-bold text-stone-800">Nhật ký</h1>
      <p className="mt-1 text-sm text-stone-500">
        Chạm vào một ngày để đọc lại những gì bạn đã viết.
      </p>

      <div className="mt-5 grid grid-cols-7 gap-2">
        {Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).map((day) => {
          const status = statusOf(day);
          const locked = status === 'locked';
          const selected = day === selectedDay;
          const base =
            'flex aspect-square items-center justify-center rounded-xl text-sm font-semibold transition-colors';
          const byStatus: Record<CellStatus, string> = {
            both: 'bg-accent-600 text-white',
            partial: 'bg-accent-200 text-accent-800',
            none: 'bg-white text-stone-400 shadow-sm',
            locked: 'bg-stone-100 text-stone-300',
          };
          return (
            <button
              key={day}
              type="button"
              disabled={locked}
              onClick={() => setSelectedDay(selected ? null : day)}
              className={`${base} ${byStatus[status]} ${
                selected ? 'ring-2 ring-accent-700 ring-offset-1' : ''
              }`}
            >
              {status === 'both' ? '✓' : day}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-500">
        <span>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-accent-600 align-middle" />
          Xong cả 2
        </span>
        <span>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-accent-200 align-middle" />
          Xong 1 nghi thức
        </span>
        <span>
          <span className="mr-1 inline-block h-3 w-3 rounded bg-white align-middle shadow-sm" />
          Chưa làm
        </span>
      </div>

      {selectedDay != null && (
        <DayDetail day={selectedDay} record={selectedRecord} />
      )}
    </div>
  );
}

function DayDetail({ day, record }: { day: number; record: DayRecord | undefined }) {
  const program = programDay(day);
  const morningItems =
    record?.morning.items.filter((it) => it.grateful.trim() !== '') ?? [];
  const eveningText = record?.evening.text.trim() ?? '';

  return (
    <section className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-accent-700">Ngày {day}/28</p>
      <h2 className="mt-1 text-lg font-bold text-stone-800">{program.title}</h2>

      <h3 className="mt-4 text-sm font-semibold text-stone-700">
        🌅 10 điều biết ơn
      </h3>
      {morningItems.length === 0 ? (
        <p className="mt-1 text-sm text-stone-400">Chưa có ghi chép.</p>
      ) : (
        <ol className="mt-2 space-y-2">
          {morningItems.map((it, i) => (
            <li key={i} className="text-base leading-relaxed text-stone-700">
              <span className="font-semibold text-accent-700">{i + 1}.</span>{' '}
              Tôi biết ơn về {it.grateful}
              {it.because.trim() !== '' && (
                <span className="text-stone-500">, bởi vì {it.because}</span>
              )}
            </li>
          ))}
        </ol>
      )}

      <h3 className="mt-4 text-sm font-semibold text-stone-700">
        🌙 Điều tuyệt vời nhất
      </h3>
      {eveningText === '' ? (
        <p className="mt-1 text-sm text-stone-400">Chưa có ghi chép.</p>
      ) : (
        <p className="mt-1 text-base leading-relaxed text-stone-700">{eveningText}</p>
      )}
    </section>
  );
}
