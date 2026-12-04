import { useGetNotice1Suspense } from "@/api/generated/notice-공지";
import type { ApiResponseNoticeDetailResponse } from "@/api/model";
import NavigationBarLayout from "@/components/layout/NavigationBarLayout/NavigationBarLayout";
import { formatFullDate } from "@/utils/date";
import * as S from "./NoticeDetailPage.styles";

interface NoticeDetailPageProps {
  /** 조회할 공지사항 ID */
  noticeId: number;
  /** 뒤로가기 핸들러 */
  onBack: () => void;
}

const NoticeDetailPage = ({ noticeId, onBack }: NoticeDetailPageProps) => {
  const { data: notice } = useGetNotice1Suspense(noticeId, {
    query: {
      select: (response) =>
        (response as unknown as ApiResponseNoticeDetailResponse).data,
    },
  });

  return (
    <NavigationBarLayout title="공지사항" onBackClick={onBack}>
      <S.Header>
        {/* TODO: NoticeDetailResponse에 카테고리(예: "중요") 필드가 추가되면 S.Chip으로 표시 */}
        <S.Title>{notice?.title}</S.Title>
        <S.DateText>
          {notice?.createdAt ? formatFullDate(new Date(notice.createdAt)) : ""}
        </S.DateText>
      </S.Header>
      <S.Content>{notice?.body}</S.Content>
    </NavigationBarLayout>
  );
};

export default NoticeDetailPage;
