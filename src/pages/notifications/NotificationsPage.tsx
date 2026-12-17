import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  getCountUnreadQueryKey,
  useGetNotifications,
  useReadAll,
} from "@/api/generated/notification-알림";
import type {
  ApiResponseNotificationsResponse,
  NotificationResponse,
} from "@/api/model";
import {
  NotificationResponseTargetType,
  NotificationResponseType,
} from "@/api/model";
import NavigationBarLayout from "@/components/layout/NavigationBarLayout/NavigationBarLayout";
import useFlowBack from "@/hooks/@common/useFlowBack";
import { formatRelativeNotificationTime } from "@/utils/date";
import { throwIfRoutableError } from "@/utils/throwIfRoutableError";
import NotificationListItem from "./components/NotificationListItem/NotificationListItem";
import { groupNotificationsByDate } from "./groupNotificationsByDate";
import * as S from "./NotificationsPage.styles";

type NotificationItem = NotificationResponse & {
  id: number;
  createdAt: string;
};

const NotificationsPage = () => {
  const navigate = useNavigate();
  const flowBack = useFlowBack();
  const queryClient = useQueryClient();
  const { mutate: readAll } = useReadAll();

  const {
    data: notificationsResponse,
    isPending,
    isError,
    error,
  } = useGetNotifications(undefined, {
    query: {
      select: (response) =>
        (response as unknown as ApiResponseNotificationsResponse).data,
    },
  });

  // 알림함은 "조회 후 전체 읽음 처리"가 백엔드 의도다(개별 읽음 처리 API 없음).
  // 이번 방문에서 받아온 데이터의 읽음/안읽음 배경은 그대로 유지하고, 다음 방문부터
  // 모두 읽음으로 보이도록 목록 쿼리는 무효화하지 않고 뱃지 개수만 갱신한다.
  // biome-ignore lint/correctness/useExhaustiveDependencies: 마운트 시 1회만 호출
  useEffect(() => {
    readAll(undefined, {
      onSuccess: () =>
        queryClient.invalidateQueries({ queryKey: getCountUnreadQueryKey() }),
    });
  }, []);

  throwIfRoutableError(error);
  if (isError) return null;
  if (isPending) return null;

  const notifications = (notificationsResponse?.notifications ?? []).filter(
    (notification): notification is NotificationItem =>
      notification.id !== undefined && notification.createdAt !== undefined,
  );
  const groups = groupNotificationsByDate(notifications);

  const handleItemClick = (notification: NotificationItem) => {
    // link가 알림을 눌렀을 때 이동할 전체 주소(서비스 내부 화면도 포함)를 내려준다.
    if (notification.link) {
      window.location.href = notification.link;
      return;
    }
    // link가 없는 과거 데이터 대비 폴백: 방명록 알림은 해당 스페이스 방명록 목록으로,
    // 그 외는 공지함 목록으로 이동한다.
    if (
      notification.targetType === NotificationResponseTargetType.GUEST_BOOK &&
      notification.targetKey
    ) {
      navigate({
        to: "/spaces/$spaceId/guestbook",
        params: { spaceId: notification.targetKey },
      });
      return;
    }
    navigate({ to: "/my-page/notices" });
  };

  return (
    <NavigationBarLayout
      title="알림"
      onBackClick={() => flowBack({ to: "/home" })}
    >
      {groups.length === 0 ? (
        <S.EmptyState>
          <S.EmptyStateText>아직 알림이 없어요</S.EmptyStateText>
        </S.EmptyState>
      ) : (
        <S.List>
          {groups.map((group, groupIndex) => (
            <S.Group key={`${group.date}-${groupIndex}`}>
              <S.DateLabel>{group.date}</S.DateLabel>
              {group.items.map((notification) => (
                <NotificationListItem
                  key={notification.id}
                  type={
                    notification.type ?? NotificationResponseType.ADMIN_MESSAGE
                  }
                  title={notification.title ?? ""}
                  body={notification.body}
                  time={formatRelativeNotificationTime(
                    new Date(notification.createdAt),
                  )}
                  isRead={notification.readAt != null}
                  isExternalLink={
                    notification.targetType ===
                    NotificationResponseTargetType.EXTERNAL
                  }
                  onClick={() => handleItemClick(notification)}
                />
              ))}
            </S.Group>
          ))}
        </S.List>
      )}
    </NavigationBarLayout>
  );
};

export default NotificationsPage;
