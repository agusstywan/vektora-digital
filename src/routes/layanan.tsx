import { createFileRoute } from "@tanstack/react-router";
import { Services, Contact } from "@/components/site/Sections";
import { buildBreadcrumbJsonLd, buildServicesJsonLd, seo } from "@/lib/seo";

export const Route = createFileRoute("/layanan")({
  head: () =>
    seo(
      "Layanan — Vektora Digital",
      "Brand identity, desain media sosial, branding kit, website, dan solusi e-commerce dari Vektora Digital.",
      {
        path: "/layanan",
        jsonLd: [
          buildServicesJsonLd(),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Layanan", path: "/layanan" },
          ]),
        ],
      },
    ),
  component: () => (
    <>
      <Services asPage />
      <Contact />
    </>
  ),
});
