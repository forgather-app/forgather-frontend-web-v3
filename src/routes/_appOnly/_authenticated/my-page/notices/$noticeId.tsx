import { createFileRoute } from "@tanstack/react-router";
import { Suspense } from "react";
import useFlowBack from "@/hooks/@common/useFlowBack";
import NoticeDetailPage from "@/pages/noticeDetail/NoticeDetailPage";

export const Route = createFileRoute(
  "/_appOnly/_authenticated/my-page/notices/$noticeId",
)({
  component: RouteComponent,
});

function RouteComponent() {
  const { noticeId } = Route.useParams();
  const flowBack = useFlowBack();

  return (
    <Suspense fallback={null}>
      <NoticeDetailPage
        noticeId={Number(noticeId)}
        onBack={() => flowBack({ to: "/my-page/notices" })}
      />
    </Suspense>
  );
}
