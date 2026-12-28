import { createFileRoute } from "@tanstack/react-router";
import { Process, Contact } from "@/components/site/Sections";
import { buildBreadcrumbJsonLd, buildProcessHowToJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/proses")({
  head: () =>
    seo(
      "Proses — Vektora Digital",
      "Lima tahap kerja Vektora Digital: discovery, creative direction, design & development, review, dan final delivery.",
      {
        path: "/proses",
        jsonLd: [
          buildProcessHowToJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Proses", path: "/proses" },
          ]),
        ],
      },
    ),
  component: () => (
    <>
      <Process asPage />
      <Contact />
    </>
  ),
});
