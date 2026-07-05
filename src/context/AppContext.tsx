import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import {
  emptyDayRecord,
  getAllDays,
  getMeta,
  isDayComplete,
  putDay,
  replaceAllData,
  setMeta,
} from '../lib/db';
import type { DayRecord, GratitudeItem } from '../lib/db';
import { dayNumberFromStart, todayKey } from '../lib/dates';
import { computeStreakInfo } from '../lib/streak';
import type { StreakInfo } from '../lib/streak';
import { PROGRAM } from '../data/program';

export const TOTAL_DAYS = 28;

export type Screen = 'home' | 'morning' | 'evening' | 'journal';

interface AppContextValue {
  loading: boolean;
  /** Ngày hiện tại trong hành trình, đã clamp 1..28. */
  currentDayNumber: number;
  /** true nếu đã qua ngày 28 (hành trình kết thúc). */
  journeyFinished: boolean;
  days: ReadonlyMap<number, DayRecord>;
  streak: number;
  streakInfo: StreakInfo;
  startDate: string | null;
  screen: Screen;
  setScreen: (s: Screen) => void;
  saveMorningItem: (day: number, index: number, item: GratitudeItem) => void;
  completeMorning: (day: number) => void;
  saveEveningText: (day: number, text: string) => void;
  completeEvening: (day: number) => void;
  restoreData: (startDate: string, records: DayRecord[]) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [today, setToday] = useState(todayKey);
  const [days, setDays] = useState<Map<number, DayRecord>>(new Map());
  const [screen, setScreen] = useState<Screen>('home');

  // Khởi tạo: đọc startDate + toàn bộ ngày từ IndexedDB.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let start = await getMeta('startDate');
      if (!start) {
        start = todayKey();
        await setMeta('startDate', start);
      }
      const all = await getAllDays();
      if (cancelled) return;
      setStartDate(start);
      setDays(new Map(all.map((r) => [r.day, r])));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Ngày mới mở khóa lúc 00:00 local: kiểm tra khi quay lại tab và mỗi phút.
  useEffect(() => {
    const refresh = () => setToday(todayKey());
    const id = setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const rawDayNumber = startDate ? dayNumberFromStart(startDate, today) : 1;
  const currentDayNumber = Math.min(Math.max(rawDayNumber, 1), TOTAL_DAYS);
  const journeyFinished = rawDayNumber > TOTAL_DAYS;

  const streakInfo = useMemo(() => {
    const completed = new Set<number>();
    for (const [day, record] of days) {
      if (isDayComplete(record)) completed.add(day);
    }
    return computeStreakInfo(completed, currentDayNumber);
  }, [days, currentDayNumber]);
  const streak = streakInfo.streak;

  const updateDay = useCallback(
    (day: number, mutate: (record: DayRecord) => DayRecord) => {
      setDays((prev) => {
        const base = prev.get(day) ?? emptyDayRecord(day, todayKey());
        const next = mutate(base);
        void putDay(next);
        const map = new Map(prev);
        map.set(day, next);
        return map;
      });
    },
    [],
  );

  // Chỉ cho phép ghi vào ngày hiện tại (không sửa quá khứ, không làm trước tương lai).
  const canWrite = useCallback(
    (day: number) => day === currentDayNumber && !journeyFinished,
    [currentDayNumber, journeyFinished],
  );

  const saveMorningItem = useCallback(
    (day: number, index: number, item: GratitudeItem) => {
      if (!canWrite(day)) return;
      updateDay(day, (r) => ({
        ...r,
        morning: {
          ...r.morning,
          items: r.morning.items.map((it, i) => (i === index ? item : it)),
        },
      }));
    },
    [canWrite, updateDay],
  );

  const completeMorning = useCallback(
    (day: number) => {
      if (!canWrite(day)) return;
      updateDay(day, (r) => ({
        ...r,
        morning: { ...r.morning, completedAt: r.morning.completedAt ?? Date.now() },
      }));
    },
    [canWrite, updateDay],
  );

  const saveEveningText = useCallback(
    (day: number, text: string) => {
      if (!canWrite(day)) return;
      updateDay(day, (r) => ({ ...r, evening: { ...r.evening, text } }));
    },
    [canWrite, updateDay],
  );

  const completeEvening = useCallback(
    (day: number) => {
      if (!canWrite(day)) return;
      updateDay(day, (r) => ({
        ...r,
        evening: { ...r.evening, completedAt: r.evening.completedAt ?? Date.now() },
      }));
    },
    [canWrite, updateDay],
  );

  const restoreData = useCallback(
    async (newStartDate: string, records: DayRecord[]) => {
      await replaceAllData(newStartDate, records);
      setStartDate(newStartDate);
      setDays(new Map(records.map((r) => [r.day, r])));
    },
    [],
  );

  const value: AppContextValue = {
    loading,
    currentDayNumber,
    journeyFinished,
    days,
    streak,
    streakInfo,
    startDate,
    screen,
    setScreen,
    saveMorningItem,
    completeMorning,
    saveEveningText,
    completeEvening,
    restoreData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp phải được dùng bên trong <AppProvider>');
  return ctx;
}

// eslint-disable-next-line react-refresh/only-export-components
export function programDay(day: number) {
  return PROGRAM[Math.min(Math.max(day, 1), TOTAL_DAYS) - 1];
}
