import type { ComponentType, SVGProps } from "react";
import { NotificationResponseType } from "@/api/model";
import IcBell from "@/assets/icons/ic_bell.svg?react";
import IcMail from "@/assets/icons/ic_mail.svg?react";
import * as S from "./NotificationListItem.styles";

const ICON_BY_TYPE: Partial<
  Record<NotificationResponseType, ComponentType<SVGProps<SVGSVGElement>>>
> = {
  [NotificationResponseType.GUEST_BOOK_CARD_WRITTEN]: IcMail,
};

interface NotificationListItemProps {
  /** 알림 종류. 아이콘 선택에 사용하며, 모르는 값이면 기본 벨 아이콘을 사용합니다 */
  type: NotificationResponseType;
  /** 알림 제목 (서버가 렌더링해 내려주는 문자열) */
  title: string;
  /** 알림 본문. 없으면 표시하지 않습니다 */
  body?: string;
  /** 알림 발생 시각 (예: "16:00", "어제", "11월 01일") */
  time: string;
  /** 읽음 여부. false면 강조 배경으로 표시됩니다 */
  isRead: boolean;
  /** 외부 링크로 연결되는 알림이면 제목 옆에 외부 링크 아이콘을 표시합니다 */
  isExternalLink?: boolean;
  /** 항목 클릭 핸들러 */
  onClick: () => void;
}

const NotificationListItem = ({
  type,
  title,
  body,
  time,
  isRead,
  isExternalLink = false,
  onClick,
}: NotificationListItemProps) => {
  const isHighlighted = !isRead;
  const Icon = ICON_BY_TYPE[type] ?? IcBell;

  return (
    <S.Row
      type="button"
      onClick={onClick}
      aria-label={`${title}, ${time}`}
      $isHighlighted={isHighlighted}
    >
      <S.IconBox $isHighlighted={isHighlighted} aria-hidden>
        <Icon width={24} height={24} />
      </S.IconBox>
      <S.TextGroup aria-hidden>
        <S.TitleRow>
          <S.Title>{title}</S.Title>
          {isExternalLink && <S.OutsideIcon width={16} height={16} />}
        </S.TitleRow>
        {body && <S.Body>{body}</S.Body>}
        <S.Time>{time}</S.Time>
      </S.TextGroup>
    </S.Row>
  );
};

export default NotificationListItem;
