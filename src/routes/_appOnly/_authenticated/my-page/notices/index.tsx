import { createFileRoute } from "@tanstack/react-router";
import NoticesPage from "@/pages/notices/NoticesPage";

export const Route = createFileRoute(
  "/_appOnly/_authenticated/my-page/notices/",
)({
  component: NoticesPage,
});
