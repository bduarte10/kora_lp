import { HubFooter, HubHeader, HubIntro, HubTools } from "@/components/sections/hub";
import { hub } from "@/content/hub";
import { site } from "@/content/site";
import type { Metadata } from "next";

const title = `${hub.name} · ${hub.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: hub.description,
  applicationName: hub.name,
  keywords: null,
  alternates: { canonical: "/", languages: { "pt-BR": "/" } },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: hub.name,
    title,
    description: hub.description,
  },
  twitter: { card: "summary_large_image", title, description: hub.description },
};

export default function HubPage() {
  return (
    <>
      <HubHeader />
      <main id="main">
        <HubIntro />
        <HubTools />
      </main>
      <HubFooter />
    </>
  );
}
