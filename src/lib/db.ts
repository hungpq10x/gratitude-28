import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';

export interface GratitudeItem {
  grateful: string;
  because: string;
}

export interface DayRecord {
  day: number;
  dateKey: string;
  morning: {
    items: GratitudeItem[]; // luôn dài 10
    completedAt: number | null;
  };
  evening: {
    text: string;
    completedAt: number | null;
  };
}

export const MORNING_ITEM_COUNT = 10;

interface Gratitude28DB extends DBSchema {
  days: {
    key: number;
    value: DayRecord;
  };
  meta: {
    key: string;
    value: string;
  };
}

const DB_NAME = 'gratitude28';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<Gratitude28DB>> | null = null;

function getDB(): Promise<IDBPDatabase<Gratitude28DB>> {
  if (!dbPromise) {
    dbPromise = openDB<Gratitude28DB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        db.createObjectStore('days', { keyPath: 'day' });
        db.createObjectStore('meta');
      },
    });
  }
  return dbPromise;
}

export async function getMeta(key: string): Promise<string | undefined> {
  return (await getDB()).get('meta', key);
}

export async function setMeta(key: string, value: string): Promise<void> {
  await (await getDB()).put('meta', value, key);
}

export async function getDay(day: number): Promise<DayRecord | undefined> {
  return (await getDB()).get('days', day);
}

export async function getAllDays(): Promise<DayRecord[]> {
  return (await getDB()).getAll('days');
}

export async function putDay(record: DayRecord): Promise<void> {
  await (await getDB()).put('days', record);
}

/** Thay toàn bộ dữ liệu (dùng khi khôi phục từ bản sao lưu) trong 1 transaction. */
export async function replaceAllData(
  startDate: string,
  records: DayRecord[],
): Promise<void> {
  const db = await getDB();
  const tx = db.transaction(['days', 'meta'], 'readwrite');
  await tx.objectStore('days').clear();
  for (const r of records) {
    await tx.objectStore('days').put(r);
  }
  await tx.objectStore('meta').put(startDate, 'startDate');
  await tx.done;
}

export function emptyDayRecord(day: number, dateKey: string): DayRecord {
  return {
    day,
    dateKey,
    morning: {
      items: Array.from({ length: MORNING_ITEM_COUNT }, () => ({
        grateful: '',
        because: '',
      })),
      completedAt: null,
    },
    evening: { text: '', completedAt: null },
  };
}

/** Ngày hoàn thành khi xong cả 2 nghi thức. */
export function isDayComplete(record: DayRecord | undefined): boolean {
  return Boolean(record?.morning.completedAt && record?.evening.completedAt);
}

/** Số mục sáng đã viết (trường "Tôi biết ơn về..." không rỗng). */
export function countMorningItems(record: DayRecord | undefined): number {
  if (!record) return 0;
  return record.morning.items.filter((it) => it.grateful.trim() !== '').length;
}
