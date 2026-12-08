import { formatFullDate } from "@/utils/date";

export interface GroupableNotification {
  createdAt: string;
}

export interface DateGroup<T> {
  /** 날짜 그룹 라벨 (예: "2026.11.01") */
  date: string;
  items: T[];
}

/**
 * 생성일 내림차순으로 정렬된 알림 목록을 날짜별로 묶는다. 입력이 이미 정렬돼 있다는
 * 전제 하에 "연속된" 항목만 같은 그룹으로 합친다 — 정렬이 깨져 같은 날짜가 떨어져
 * 나타나면 그룹도 따로 생성된다.
 */
export const groupNotificationsByDate = <T extends GroupableNotification>(
  notifications: T[],
): DateGroup<T>[] => {
  const groups: DateGroup<T>[] = [];

  for (const notification of notifications) {
    const date = formatFullDate(new Date(notification.createdAt));
    const lastGroup = groups.at(-1);

    if (lastGroup && lastGroup.date === date) {
      lastGroup.items.push(notification);
    } else {
      groups.push({ date, items: [notification] });
    }
  }

  return groups;
};
