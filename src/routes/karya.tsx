import { createFileRoute } from "@tanstack/react-router";
import { Works, Contact } from "@/components/site/Sections";
import { buildBreadcrumbJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/karya")({
  head: () =>
    seo(
      "Karya — Vektora Digital",
      "Beberapa brand dan bisnis yang pernah dibantu Vektora Digital.",
      {
        path: "/karya",
        jsonLd: buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Karya", path: "/karya" },
        ]),
      },
    ),
  component: () => (
    <>
      <Works asPage />
      <Contact />
    </>
  ),
});
