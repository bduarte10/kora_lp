import { Hero } from "@/components/sections/hero";
import { HomeBody } from "@/components/sections/home-body";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  offerServiceJsonLd,
  professionalServiceJsonLd,
} from "@/lib/seo";
import type { Metadata } from "next";

const title = `${site.name} · ${site.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  alternates: { canonical: site.geoPath, languages: { "pt-BR": site.geoPath } },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.geoPath,
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: site.defaultOgImage, width: 1200, height: 630, alt: site.name }],
  },
};

export default function GeoPage() {
  return (
    <>
      <JsonLd data={professionalServiceJsonLd} />
      <JsonLd data={offerServiceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Hero />
      <HomeBody />
    </>
  );
}
