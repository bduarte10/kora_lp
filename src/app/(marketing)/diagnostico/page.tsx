import { LeadForm } from "@/components/forms/lead-form";
import { JsonLd } from "@/components/seo/json-ld";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { KoraBrand } from "@/components/ui/kora-brand";
import { diagnosticApplication } from "@/content/diagnostic-application";
import { offer } from "@/content/offer";
import { site, whatsappLink } from "@/content/site";
import { offerServiceJsonLd } from "@/lib/seo";
import { ArrowLeft, Instagram, Linkedin, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

const pageUrl = `${site.url}${diagnosticApplication.route}`;

export const metadata: Metadata = {
  title: "Enviar briefing",
  description: diagnosticApplication.description,
  alternates: {
    canonical: diagnosticApplication.route,
    languages: { "pt-BR": diagnosticApplication.route },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: pageUrl,
    siteName: site.name,
    title: "Enviar briefing | Kora",
    description: diagnosticApplication.description,
    images: [
      {
        url: site.defaultOgImage,
        width: 1200,
        height: 630,
        alt: "Briefing de projeto Kora",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enviar briefing | Kora",
    description: diagnosticApplication.description,
    images: [site.defaultOgImage],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: site.name,
      item: `${site.url}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Briefing",
      item: pageUrl,
    },
  ],
};

export default function DiagnosticApplicationPage() {
  return (
    <>
      <JsonLd data={offerServiceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <div className="min-h-screen bg-obsidian text-foreground">
        <header className="px-4 pt-3.5 sm:px-6 sm:pt-4">
          <div className="glass-bar mx-auto flex h-[58px] max-w-[1240px] items-center justify-between gap-4 rounded-full px-4 sm:h-[60px] sm:px-5">
            <a href="/" aria-label={`${site.name}, início`} className="inline-flex items-center">
              <KoraBrand />
            </a>
            <div className="flex items-center gap-2.5">
              <a
                href="/"
                className="hidden min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-foreground-muted transition hover:text-foreground sm:inline-flex"
              >
                <ArrowLeft size={15} aria-hidden />
                Voltar
              </a>
              <TrackedLink
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                event={{ event: "whatsapp_click", location: "diagnostic-page-header" }}
                className="glass-btn inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium"
              >
                <MessageCircle size={15} className="text-copper-light" aria-hidden />
                WhatsApp
              </TrackedLink>
            </div>
          </div>
        </header>

        <section className="container-page py-12 sm:py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="border-b border-white/[0.08] pb-8">
                <p className="eyebrow">Briefing de projeto</p>
                <h1 className="display mt-4 max-w-[14ch] text-[length:var(--fs-h1)] text-foreground">
                  {diagnosticApplication.title}
                </h1>
                <p className="mt-5 max-w-prose text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted">
                  {diagnosticApplication.description}
                </p>
              </div>

              <div className="py-8">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-copper-light">
                  O que esperar
                </p>
                <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {diagnosticApplication.expectations.map((item) => (
                    <div key={item.label} className="grid gap-2 py-5 sm:grid-cols-[8.5rem_1fr]">
                      <p className="text-xs font-medium uppercase tracking-[0.06em] text-foreground-subtle">
                        {item.label}
                      </p>
                      <div>
                        <p className="font-medium text-foreground">{item.value}</p>
                        <p className="mt-1 text-sm leading-relaxed text-foreground-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-foreground-subtle">
                {offer.price}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-col gap-4 rounded-[20px] border border-white/[0.08] bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="font-medium text-foreground">Prefere falar agora?</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground-muted">
                    20 minutos no WhatsApp para entender seu projeto.
                  </p>
                </div>
                <TrackedLink
                  href={site.ctas.callHref}
                  target="_blank"
                  rel="noreferrer"
                  event={{
                    event: "whatsapp_click",
                    label: site.ctas.call,
                    location: "diagnostic-page-top",
                  }}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-obsidian transition hover:bg-foreground/90"
                >
                  <MessageCircle size={15} aria-hidden />
                  {site.ctas.call}
                </TrackedLink>
              </div>

              <div className="mt-5 rounded-[24px] border border-white/[0.1] bg-surface p-6 shadow-[var(--shadow-lg)] sm:p-8 lg:p-10">
                <h2 className="display-balanced text-[length:var(--fs-h3)] text-foreground">
                  A gente chama você no WhatsApp
                </h2>
                <p className="mt-2 mb-7 text-sm leading-relaxed text-foreground-muted">
                  Quanto mais direto for o resumo, mais objetiva é a nossa primeira conversa.
                </p>
                <LeadForm />
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/[0.08] bg-surface">
          <div className="container-page flex flex-col gap-3 py-6 text-xs text-foreground-subtle sm:flex-row sm:items-center sm:justify-between">
            <p>{diagnosticApplication.footerNote}</p>
            <div className="flex flex-wrap gap-4">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Kora no Instagram"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Instagram size={14} aria-hidden />
                Instagram
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Kora no LinkedIn"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
              >
                <Linkedin size={14} aria-hidden />
                LinkedIn
              </a>
              <a href="/politica-de-privacidade" className="hover:text-foreground">
                Política de privacidade
              </a>
              <a href="/termos" className="hover:text-foreground">
                Termos
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
