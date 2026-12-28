import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/site/Sections";
import { buildBreadcrumbJsonLd, seo, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/kontak")({
  head: () =>
    seo(
      "Kontak — Vektora Digital",
      "Hubungi Vektora Digital via WhatsApp 085643672009 atau email agosst7@gmail.com.",
      {
        path: "/kontak",
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Kontak Vektora Digital",
            url: `${SITE_URL}/kontak`,
            mainEntity: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Kontak", path: "/kontak" },
          ]),
        ],
      },
    ),
  component: () => <Contact asPage />,
});
