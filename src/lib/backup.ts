import { MORNING_ITEM_COUNT } from './db';
import type { DayRecord } from './db';

export interface BackupFile {
  app: 'gratitude28';
  version: 1;
  exportedAt: string;
  startDate: string;
  days: DayRecord[];
}

export function serializeBackup(startDate: string, days: DayRecord[]): string {
  const backup: BackupFile = {
    app: 'gratitude28',
    version: 1,
    exportedAt: new Date().toISOString(),
    startDate,
    days: [...days].sort((a, b) => a.day - b.day),
  };
  return JSON.stringify(backup, null, 2);
}

const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Đọc và kiểm tra tệp sao lưu. Ném Error (thông điệp tiếng Việt) nếu không hợp lệ.
 * Dữ liệu ngày được chuẩn hóa về đúng cấu trúc DayRecord (10 mục sáng).
 */
export function parseBackup(json: string): BackupFile {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    throw new Error('Tệp không phải JSON hợp lệ.');
  }
  if (typeof raw !== 'object' || raw === null) {
    throw new Error('Tệp sao lưu không đúng định dạng.');
  }
  const obj = raw as Record<string, unknown>;
  if (obj.app !== 'gratitude28' || obj.version !== 1) {
    throw new Error('Đây không phải tệp sao lưu của ứng dụng 28 Ngày Biết Ơn.');
  }
  if (typeof obj.startDate !== 'string' || !DATE_KEY_RE.test(obj.startDate)) {
    throw new Error('Ngày bắt đầu trong tệp sao lưu không hợp lệ.');
  }
  if (!Array.isArray(obj.days)) {
    throw new Error('Dữ liệu ngày trong tệp sao lưu không hợp lệ.');
  }

  const days = obj.days.map((d, i) => normalizeDay(d, i));
  const seen = new Set<number>();
  for (const d of days) {
    if (seen.has(d.day)) {
      throw new Error(`Ngày ${d.day} xuất hiện nhiều lần trong tệp sao lưu.`);
    }
    seen.add(d.day);
  }

  return {
    app: 'gratitude28',
    version: 1,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : '',
    startDate: obj.startDate,
    days,
  };
}

function normalizeDay(raw: unknown, index: number): DayRecord {
  const fail = () => new Error(`Mục ngày thứ ${index + 1} trong tệp không hợp lệ.`);
  if (typeof raw !== 'object' || raw === null) throw fail();
  const d = raw as Record<string, unknown>;
  if (typeof d.day !== 'number' || !Number.isInteger(d.day) || d.day < 1 || d.day > 28) {
    throw fail();
  }
  if (typeof d.dateKey !== 'string' || !DATE_KEY_RE.test(d.dateKey)) throw fail();

  const morning = d.morning as Record<string, unknown> | undefined;
  const evening = d.evening as Record<string, unknown> | undefined;
  if (!morning || !Array.isArray(morning.items) || !evening) throw fail();

  const items = Array.from({ length: MORNING_ITEM_COUNT }, (_, i) => {
    const it = (morning.items as unknown[])[i] as Record<string, unknown> | undefined;
    return {
      grateful: typeof it?.grateful === 'string' ? it.grateful : '',
      because: typeof it?.because === 'string' ? it.because : '',
    };
  });

  return {
    day: d.day,
    dateKey: d.dateKey,
    morning: {
      items,
      completedAt: typeof morning.completedAt === 'number' ? morning.completedAt : null,
    },
    evening: {
      text: typeof evening.text === 'string' ? evening.text : '',
      completedAt: typeof evening.completedAt === 'number' ? evening.completedAt : null,
    },
  };
}
