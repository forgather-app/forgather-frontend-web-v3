import { createFileRoute } from "@tanstack/react-router";
import NotificationsPage from "@/pages/notifications/NotificationsPage";

export const Route = createFileRoute("/_appOnly/_authenticated/notifications/")(
  {
    component: NotificationsPage,
  },
);
