import { createFileRoute } from "@tanstack/react-router";
import { Pricing, Contact } from "@/components/site/Sections";
import { buildBreadcrumbJsonLd, buildOfferCatalogJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/paket-website")({
  head: () =>
    seo(
      "Paket Website — Vektora Digital",
      "Paket website Vektora Digital mulai Rp300.000 — BASIC, STARTER, PRO, PREMIUM, dan CUSTOM.",
      {
        path: "/paket-website",
        jsonLd: [
          buildOfferCatalogJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Paket Website", path: "/paket-website" },
          ]),
        ],
      },
    ),
  component: () => (
    <>
      <Pricing asPage />
      <Contact />
    </>
  ),
});
