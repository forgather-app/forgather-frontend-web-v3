import IcBell from "@/assets/icons/ic_bell.svg?react";
import * as S from "./NotificationListItem.styles";

interface NotificationListItemProps {
  /** 알림 제목 (서버가 렌더링해 내려주는 문자열) */
  title: string;
  /** 알림 본문. 없으면 표시하지 않습니다 */
  body?: string;
  /** 알림 발생 시각 (예: "16:00") */
  time: string;
  /** 읽음 여부. false면 강조 배경으로 표시됩니다 */
  isRead: boolean;
  /** 항목 클릭 핸들러 */
  onClick: () => void;
}

const NotificationListItem = ({
  title,
  body,
  time,
  isRead,
  onClick,
}: NotificationListItemProps) => {
  const isHighlighted = !isRead;

  return (
    <S.Row
      type="button"
      onClick={onClick}
      aria-label={`${title}, ${time}`}
      $isHighlighted={isHighlighted}
    >
      <S.IconBox $isHighlighted={isHighlighted} aria-hidden>
        <IcBell width={24} height={24} />
      </S.IconBox>
      <S.TextGroup aria-hidden>
        <S.Title>{title}</S.Title>
        {body && <S.Body>{body}</S.Body>}
      </S.TextGroup>
      <S.Time aria-hidden>{time}</S.Time>
    </S.Row>
  );
};

export default NotificationListItem;
