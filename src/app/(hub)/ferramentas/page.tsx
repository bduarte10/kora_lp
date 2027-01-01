import { HubFooter, HubHeader, HubIntro, HubTools } from "@/components/sections/hub";
import { hub } from "@/content/hub";
import { site } from "@/content/site";
import type { Metadata } from "next";

const title = `${hub.name} · ${hub.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: hub.description,
  applicationName: hub.name,
  alternates: { canonical: site.toolsPath, languages: { "pt-BR": site.toolsPath } },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.toolsPath,
    siteName: hub.name,
    title,
    description: hub.description,
    images: [{ url: site.defaultOgImage, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description: hub.description },
};

export default function FerramentasPage() {
  return (
    <div className="min-h-screen bg-obsidian text-foreground">
      <HubHeader />
      <main id="main">
        <HubIntro />
        <HubTools />
      </main>
      <HubFooter />
    </div>
  );
}
