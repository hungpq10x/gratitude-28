import { useRef, useState } from 'react';
import { TOTAL_DAYS, programDay, useApp } from '../context/AppContext';
import { isDayComplete } from '../lib/db';
import type { DayRecord } from '../lib/db';
import { parseBackup, serializeBackup } from '../lib/backup';
import { todayKey } from '../lib/dates';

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

      <BackupSection />
    </div>
  );
}

function BackupSection() {
  const { startDate, days, restoreData } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const handleExport = () => {
    const json = serializeBackup(startDate ?? todayKey(), [...days.values()]);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `biet-on-28-sao-luu-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ ok: true, text: 'Đã tải bản sao lưu về máy.' });
  };

  const handleImport = async (file: File) => {
    try {
      const backup = parseBackup(await file.text());
      const confirmed = window.confirm(
        'Khôi phục sẽ THAY THẾ toàn bộ dữ liệu hiện tại trên thiết bị này bằng nội dung trong tệp. Tiếp tục?',
      );
      if (!confirmed) return;
      await restoreData(backup.startDate, backup.days);
      setMessage({
        ok: true,
        text: `Đã khôi phục ${backup.days.length} ngày từ bản sao lưu.`,
      });
    } catch (e) {
      setMessage({
        ok: false,
        text: e instanceof Error ? e.message : 'Không đọc được tệp sao lưu.',
      });
    }
  };

  return (
    <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold text-stone-800">
        Sao lưu &amp; khôi phục
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-stone-500">
        Nhật ký chỉ nằm trên thiết bị này. Tải bản sao lưu để không mất dữ liệu
        khi đổi máy hay xóa trình duyệt.
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={handleExport}
          className="flex-1 rounded-xl bg-accent-600 py-2.5 text-sm font-semibold text-white active:bg-accent-700"
        >
          ⬇️ Tải bản sao lưu
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex-1 rounded-xl border border-accent-300 py-2.5 text-sm font-semibold text-accent-700 active:bg-accent-100"
        >
          ⬆️ Khôi phục từ tệp
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) void handleImport(file);
        }}
      />
      {message && (
        <p
          className={`mt-3 text-sm ${message.ok ? 'text-accent-700' : 'text-red-600'}`}
        >
          {message.text}
        </p>
      )}
    </section>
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
