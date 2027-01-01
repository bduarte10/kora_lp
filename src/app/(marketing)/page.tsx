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
  description: site.description,
  alternates: { canonical: "/", languages: { "pt-BR": "/" } },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: site.defaultOgImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [site.defaultOgImage],
  },
};

export default function HomePage() {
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
