// Mọi tính toán ngày dùng giờ máy local; ngày mới mở khóa lúc 00:00 local.

/** Chuyển Date thành khóa 'YYYY-MM-DD' theo giờ local. */
export function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

/** Số ngày lịch từ fromKey đến toKey (dương nếu toKey sau fromKey). */
export function daysBetween(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  const from = Date.UTC(fy, fm - 1, fd);
  const to = Date.UTC(ty, tm - 1, td);
  return Math.round((to - from) / 86_400_000);
}

/** Ngày thứ mấy trong hành trình (1-based), chưa clamp. */
export function dayNumberFromStart(startKey: string, currentKey: string): number {
  return daysBetween(startKey, currentKey) + 1;
}
