import { useInfiniteQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { customFetcher } from "@/api/customFetcher";
import type {
  ApiResponseNoticesResponse,
  NoticeSummaryResponse,
} from "@/api/model";
import NavigationBarLayout from "@/components/layout/NavigationBarLayout/NavigationBarLayout";
import { CONSTRAINTS } from "@/constants/constraints";
import useFlowBack from "@/hooks/@common/useFlowBack";
import useInfiniteScroll from "@/hooks/@common/useInfiniteScroll";
import { formatFullDate } from "@/utils/date";
import { throwIfRoutableError } from "@/utils/throwIfRoutableError";
import NoticeListItem from "./components/NoticeListItem/NoticeListItem";
import * as S from "./NoticesPage.styles";

// 생성된 useGetAllNotices1 훅은 파라미터가 Spring Pageable 객체({ pageable })라
// orval이 중첩 객체를 그대로 문자열화해 쿼리스트링을 만들지 못한다. page/size를
// 직접 조립해 호출한다. Pageable의 page는 0부터 시작한다.
const fetchNotices = (page: number) =>
  customFetcher<ApiResponseNoticesResponse>(
    `/notices?page=${page}&size=${CONSTRAINTS.NOTICE_LIST.PAGE_SIZE}`,
  );

const NoticesPage = () => {
  const navigate = useNavigate();
  const flowBack = useFlowBack();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["notices", "list"],
    queryFn: ({ pageParam }) => fetchNotices(pageParam),
    initialPageParam: 0,
    getNextPageParam: (_lastPage, allPages) => {
      const totalPages = allPages.at(-1)?.data?.totalPages;
      if (totalPages === undefined || allPages.length >= totalPages) {
        return undefined;
      }
      return allPages.length;
    },
  });

  const pages = data?.pages.map((page) => page.data ?? {}) ?? [];
  const notices = pages
    .flatMap((page) => page.notices ?? [])
    .filter(
      (notice): notice is NoticeSummaryResponse & { id: number } =>
        notice.id !== undefined,
    );

  const { targetRef } = useInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    onIntersect: () => fetchNextPage(),
  });

  throwIfRoutableError(data ? undefined : error);
  if (isError && !data) return null;
  if (isPending) return null;

  return (
    <NavigationBarLayout
      title="공지사항"
      onBackClick={() => flowBack({ to: "/my-page" })}
    >
      {notices.length === 0 ? (
        <S.EmptyState>
          <S.EmptyStateText>등록된 공지사항이 없어요</S.EmptyStateText>
        </S.EmptyState>
      ) : (
        <S.List>
          {notices.map((notice) => (
            <NoticeListItem
              key={notice.id}
              title={notice.title ?? ""}
              date={
                notice.createdAt
                  ? formatFullDate(new Date(notice.createdAt))
                  : ""
              }
              onClick={() =>
                navigate({
                  to: "/my-page/notices/$noticeId",
                  params: { noticeId: String(notice.id) },
                })
              }
            />
          ))}
          {hasNextPage && <S.ScrollSentinel ref={targetRef} />}
        </S.List>
      )}
    </NavigationBarLayout>
  );
};

export default NoticesPage;
