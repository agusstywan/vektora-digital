import { createFileRoute } from "@tanstack/react-router";
import { DemosShowcase } from "@/components/site/DemosShowcase";
import { buildBreadcrumbJsonLd, buildDemosCollectionJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/demo/")({
  head: () =>
    seo(
      "Demo Website — Vektora Digital",
      "Lihat live preview demo website buatan Vektora Digital untuk berbagai kategori bisnis.",
      {
        path: "/demo",
        jsonLd: [
          buildDemosCollectionJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Demo", path: "/demo" },
          ]),
        ],
      },
    ),
  component: DemoIndexPage,
});

function DemoIndexPage() {
  return <DemosShowcase asPage />;
}
