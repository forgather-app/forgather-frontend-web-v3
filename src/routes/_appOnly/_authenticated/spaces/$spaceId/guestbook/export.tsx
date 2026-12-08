import { createFileRoute } from "@tanstack/react-router";
import useFlowBack from "@/hooks/@common/useFlowBack";
import GuestbookExportPage from "@/pages/guestbookExport/GuestbookExportPage";

export const Route = createFileRoute(
  "/_appOnly/_authenticated/spaces/$spaceId/guestbook/export",
)({
  component: RouteComponent,
});

function RouteComponent() {
  const { spaceId } = Route.useParams();
  const flowBack = useFlowBack();

  return (
    <GuestbookExportPage
      spaceId={spaceId}
      onBack={() =>
        flowBack({ to: "/spaces/$spaceId/guestbook", params: { spaceId } })
      }
    />
  );
}
