import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/menu")({
  beforeLoad: () => {
    throw redirect({ to: "/pedidos" });
  },
  component: MenuRedirect,
});

function MenuRedirect() {
  return null;
}
