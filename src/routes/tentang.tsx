import { createFileRoute } from "@tanstack/react-router";
import { About, Contact } from "@/components/site/Sections";
import { buildBreadcrumbJsonLd, seo, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/tentang")({
  head: () =>
    seo(
      "Tentang — Vektora Digital",
      "Vektora Digital membantu bisnis menerjemahkan ide dan karakter menjadi solusi kreatif yang relevan.",
      {
        path: "/tentang",
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "Tentang Vektora Digital",
            url: `${SITE_URL}/tentang`,
            mainEntity: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Tentang", path: "/tentang" },
          ]),
        ],
      },
    ),
  component: () => (
    <>
      <About asPage />
      <Contact />
    </>
  ),
});
