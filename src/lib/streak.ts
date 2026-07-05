/**
 * Tính streak hiện tại của hành trình.
 *
 * Quy tắc:
 * - Ngày hoàn thành (xong cả 2 nghi thức) → streak +1.
 * - Ngày đã qua mà bỏ lỡ:
 *   - Bỏ lỡ 2 ngày liên tiếp → reset streak về 0.
 *   - Đã dùng ngày ân hạn trong 7 ngày gần nhất → reset về 0.
 *   - Ngược lại → dùng 1 ngày ân hạn, streak giữ nguyên.
 * - Ngày hiện tại (currentDayNumber) chưa hoàn thành thì chưa tính là bỏ lỡ
 *   vì ngày chưa kết thúc.
 *
 * @param completedDays tập các số ngày (1-based) đã hoàn thành cả 2 nghi thức
 * @param currentDayNumber ngày hiện tại trong hành trình (1-based)
 */
export interface StreakInfo {
  streak: number;
  /** Các ngày bỏ lỡ nhưng được ân hạn (không làm gãy chuỗi). */
  graceDays: number[];
  /** Các ngày bỏ lỡ làm streak reset về 0. */
  resetDays: number[];
}

export function computeStreak(
  completedDays: ReadonlySet<number>,
  currentDayNumber: number,
): number {
  return computeStreakInfo(completedDays, currentDayNumber).streak;
}

export function computeStreakInfo(
  completedDays: ReadonlySet<number>,
  currentDayNumber: number,
): StreakInfo {
  let streak = 0;
  let prevMissed = false;
  // Ngày gần nhất đã dùng ân hạn; -Infinity = chưa dùng lần nào.
  let lastGraceDay = Number.NEGATIVE_INFINITY;
  const graceDays: number[] = [];
  const resetDays: number[] = [];

  for (let day = 1; day <= currentDayNumber; day++) {
    if (completedDays.has(day)) {
      streak++;
      prevMissed = false;
      continue;
    }
    if (day === currentDayNumber) {
      // Hôm nay chưa xong nhưng ngày chưa kết thúc — không phá chuỗi.
      break;
    }
    // Ngày đã qua và bỏ lỡ.
    if (prevMissed || day - lastGraceDay < 7) {
      streak = 0;
      resetDays.push(day);
    } else {
      lastGraceDay = day;
      graceDays.push(day);
    }
    prevMissed = true;
  }
  return { streak, graceDays, resetDays };
}
