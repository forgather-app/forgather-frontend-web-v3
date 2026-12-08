const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;

const parseDateParts = (date: Date) => ({
  year: date.getFullYear(),
  month: String(date.getMonth() + 1).padStart(2, "0"),
  day: String(date.getDate()).padStart(2, "0"),
  weekday: WEEKDAYS[date.getDay()],
  hours: String(date.getHours()).padStart(2, "0"),
  minutes: String(date.getMinutes()).padStart(2, "0"),
});

export const formatGuestDisplayDate = (date: Date): string => {
  const { year, month, day, weekday, hours, minutes } = parseDateParts(date);
  return `${year}. ${month}. ${day} (${weekday})  |  ${hours}:${minutes}`;
};

export const formatShortDate = (date: Date): string => {
  const { year, month, day } = parseDateParts(date);
  return `${String(year).slice(-2)}.${Number(month)}.${Number(day)}`;
};

export const formatPeriodDate = (date: Date): string => {
  const { year, month, day, weekday } = parseDateParts(date);
  return `${year}. ${month}. ${day} (${weekday})`;
};

export const formatExhibitionPeriod = (
  startDate: Date,
  endDate: Date,
): string => `${formatShortDate(startDate)} - ${formatShortDate(endDate)}`;

export const formatCardDate = (date: Date): string => {
  const { year, month, day } = parseDateParts(date);
  return `${String(year).slice(-2)}.${month}.${day}`;
};

export const formatCardTime = (date: Date): string => {
  const { hours, minutes } = parseDateParts(date);
  return `${hours}:${minutes}`;
};

/** 알림·공지사항 등에서 쓰는 전체 연도 날짜 문자열입니다 (YYYY.MM.DD). */
export const formatFullDate = (date: Date): string => {
  const { year, month, day } = parseDateParts(date);
  return `${year}.${month}.${day}`;
};

const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

/**
 * 알림 목록에서 쓰는 상대 시간 문자열입니다. 오늘은 시각(HH:MM), 1~6일 전은
 * "N일 전", 7~13일 전은 "1주 전", 같은 해는 "MM월 DD일", 그 이전 해는
 * "YYYY년 MM월 DD일"로 표시합니다.
 */
export const formatRelativeNotificationTime = (
  date: Date,
  now: Date = new Date(),
): string => {
  const diffDays = Math.round(
    (startOfDay(now).getTime() - startOfDay(date).getTime()) /
      (1000 * 60 * 60 * 24),
  );

  if (diffDays <= 0) return formatCardTime(date);
  if (diffDays === 1) return "어제";
  if (diffDays <= 6) return `${diffDays}일 전`;
  if (diffDays <= 13) return "1주 전";

  const { year, month, day } = parseDateParts(date);
  if (date.getFullYear() === now.getFullYear()) return `${month}월 ${day}일`;
  return `${year}년 ${month}월 ${day}일`;
};

/** API로 보낼 날짜 전용(시간 없음) 문자열로 변환합니다 (YYYY-MM-DD). */
export const toDateOnlyString = (date: Date): string => {
  const { year, month, day } = parseDateParts(date);
  return `${year}-${month}-${day}`;
};

/** API에서 받은 날짜 전용(YYYY-MM-DD) 문자열을 로컬 타임존의 Date로 변환합니다. */
export const parseDateOnlyString = (value: string): Date => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

/** 스페이스 상세에 표시하는 전시 일정입니다. 종료 연도는 시작 연도와 다를 때만 표시합니다. */
export const formatExhibitionSchedule = (
  startDate: Date,
  endDate: Date,
): string => {
  const start = parseDateParts(startDate);
  const end = parseDateParts(endDate);
  const startText = `${start.year}. ${start.month}. ${start.day}(${start.weekday})`;
  const endYear = start.year === end.year ? "" : `${end.year}. `;
  const endText = `${endYear}${end.month}. ${end.day}(${end.weekday})`;
  return `${startText} - ${endText}`;
};
