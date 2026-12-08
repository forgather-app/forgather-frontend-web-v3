import { describe, expect, it } from "vitest";
import {
  formatExhibitionSchedule,
  formatRelativeNotificationTime,
  parseDateOnlyString,
  toDateOnlyString,
} from "./date";

describe("formatExhibitionSchedule", () => {
  it.each([
    ["2026-11-10", "2026-11-28", "2026. 11. 10(화) - 11. 28(토)"],
    ["2026-12-31", "2027-01-01", "2026. 12. 31(목) - 2027. 01. 01(금)"],
  ])("%s부터 %s까지의 기간을 표시한다", (start, end, expected) => {
    expect(
      formatExhibitionSchedule(
        parseDateOnlyString(start),
        parseDateOnlyString(end),
      ),
    ).toBe(expected);
  });
});

describe("toDateOnlyString", () => {
  it("YYYY-MM-DD 형식으로 변환한다", () => {
    expect(toDateOnlyString(new Date(2026, 2, 1))).toBe("2026-03-01");
  });

  it("월·일을 0으로 채운다", () => {
    expect(toDateOnlyString(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});

describe("parseDateOnlyString", () => {
  it("YYYY-MM-DD 문자열을 로컬 타임존의 Date로 변환한다", () => {
    const date = parseDateOnlyString("2026-03-01");
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(2);
    expect(date.getDate()).toBe(1);
  });

  it("toDateOnlyString과 왕복 변환이 일치한다", () => {
    const original = "2026-01-05";
    expect(toDateOnlyString(parseDateOnlyString(original))).toBe(original);
  });
});

describe("formatRelativeNotificationTime", () => {
  const now = new Date(2026, 10, 15, 13, 0); // 2026.11.15 13:00

  it("오늘이면 시각(HH:MM)을 표시한다", () => {
    expect(
      formatRelativeNotificationTime(new Date(2026, 10, 15, 9, 5), now),
    ).toBe("09:05");
  });

  it("1일 전이면 '어제'를 표시한다", () => {
    expect(
      formatRelativeNotificationTime(new Date(2026, 10, 14, 23, 59), now),
    ).toBe("어제");
  });

  it.each([
    [2, new Date(2026, 10, 13)],
    [6, new Date(2026, 10, 9)],
  ])("%s일 전이면 'N일 전'을 표시한다", (days, date) => {
    expect(formatRelativeNotificationTime(date, now)).toBe(`${days}일 전`);
  });

  it.each([
    new Date(2026, 10, 8),
    new Date(2026, 10, 2),
  ])("7~13일 전이면 '1주 전'을 표시한다 (%s)", (date) => {
    expect(formatRelativeNotificationTime(date, now)).toBe("1주 전");
  });

  it("14일 전이고 같은 해면 'MM월 DD일'을 표시한다", () => {
    expect(formatRelativeNotificationTime(new Date(2026, 10, 1), now)).toBe(
      "11월 01일",
    );
  });

  it("해가 다르면 'YYYY년 MM월 DD일'을 표시한다", () => {
    expect(formatRelativeNotificationTime(new Date(2025, 11, 25), now)).toBe(
      "2025년 12월 25일",
    );
  });
});
