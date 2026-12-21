import { createFileRoute, redirect } from "@tanstack/react-router";

// The site itself is the static pages in public/. Send "/" there from the
// server so visitors never wait for app code just to be redirected.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ href: "/Aaron_Hampton.html", statusCode: 302 });
  },
  component: () => null,
});
