import { describe, expect, it } from 'vitest';
import { computeStreak, computeStreakInfo } from './streak';

const days = (...ns: number[]) => new Set(ns);

describe('computeStreak', () => {
  it('đếm chuỗi liên tục khi hoàn thành mọi ngày', () => {
    expect(computeStreak(days(1, 2, 3, 4, 5), 5)).toBe(5);
  });

  it('trả về 0 khi chưa hoàn thành ngày nào', () => {
    expect(computeStreak(days(), 3)).toBe(0);
  });

  it('bỏ lỡ 1 ngày → streak giữ nguyên (ngày ân hạn)', () => {
    // Bỏ lỡ ngày 3, các ngày còn lại hoàn thành.
    expect(computeStreak(days(1, 2, 4, 5), 5)).toBe(4);
  });

  it('bỏ lỡ 2 ngày liên tiếp → reset streak', () => {
    // Bỏ lỡ ngày 3 và 4.
    expect(computeStreak(days(1, 2, 5, 6), 6)).toBe(2);
  });

  it('2 lần bỏ lỡ rời rạc trong cùng 7 ngày → reset', () => {
    // Bỏ lỡ ngày 3 (ân hạn) rồi bỏ lỡ ngày 6 — chưa đủ 7 ngày kể từ ân hạn.
    expect(computeStreak(days(1, 2, 4, 5, 7, 8), 8)).toBe(2);
  });

  it('2 lần bỏ lỡ cách nhau đủ 7 ngày trở lên → cả hai đều được ân hạn', () => {
    // Bỏ lỡ ngày 3 và ngày 10 (10 - 3 = 7 → được ân hạn lần nữa).
    const completed = days(1, 2, 4, 5, 6, 7, 8, 9, 11, 12);
    expect(computeStreak(completed, 12)).toBe(10);
  });

  it('ngày hiện tại chưa hoàn thành → không phá chuỗi', () => {
    // Hôm nay là ngày 4, chưa làm gì trong ngày 4.
    expect(computeStreak(days(1, 2, 3), 4)).toBe(3);
  });

  it('sau khi reset, streak đếm lại từ các ngày hoàn thành tiếp theo', () => {
    // Bỏ lỡ ngày 2 và 3 (reset), rồi hoàn thành 4..7.
    expect(computeStreak(days(1, 4, 5, 6, 7), 7)).toBe(4);
  });
});

describe('computeStreakInfo', () => {
  it('ghi nhận ngày được ân hạn', () => {
    const info = computeStreakInfo(days(1, 2, 4, 5), 5);
    expect(info.streak).toBe(4);
    expect(info.graceDays).toEqual([3]);
    expect(info.resetDays).toEqual([]);
  });

  it('ghi nhận ngày gây reset khi bỏ lỡ 2 ngày liên tiếp', () => {
    const info = computeStreakInfo(days(1, 2, 5, 6), 6);
    expect(info.graceDays).toEqual([3]);
    expect(info.resetDays).toEqual([4]);
    expect(info.streak).toBe(2);
  });

  it('không tính hôm nay chưa xong là ân hạn hay reset', () => {
    const info = computeStreakInfo(days(1, 2, 3), 4);
    expect(info.graceDays).toEqual([]);
    expect(info.resetDays).toEqual([]);
    expect(info.streak).toBe(3);
  });
});
