import IcChevronRight from "@/assets/icons/ic_chevron_right.svg?react";
import * as S from "./NoticeListItem.styles";

const CATEGORY_LABEL = {
  important: "중요",
} as const;

interface NoticeListItemProps {
  /** 강조 카테고리. 없으면 칩을 표시하지 않습니다 */
  category?: "important";
  title: string;
  /** 작성일 (예: "2026.11.01") */
  date: string;
  /** 항목 클릭 핸들러 */
  onClick: () => void;
}

const NoticeListItem = ({
  category,
  title,
  date,
  onClick,
}: NoticeListItemProps) => {
  return (
    <S.Row type="button" onClick={onClick} aria-label={`${title}, ${date}`}>
      <S.Content aria-hidden>
        {category && <S.Chip>{CATEGORY_LABEL[category]}</S.Chip>}
        <S.TextGroup>
          <S.Title>{title}</S.Title>
          <S.DateText>{date}</S.DateText>
        </S.TextGroup>
      </S.Content>
      <IcChevronRight aria-hidden="true" />
    </S.Row>
  );
};

export default NoticeListItem;
