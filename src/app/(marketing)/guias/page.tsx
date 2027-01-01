import { JsonLd } from "@/components/seo/json-ld";
import { type GuideGroup, groupLabels, guides } from "@/content/guias/registry";
import { site } from "@/content/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guias: desenvolvimento web, automação e presença em IA",
  description:
    "Guias práticos da Kora sobre SEO técnico, presença em IAs (GEO), automação de atendimento no WhatsApp e boas práticas para projetos digitais.",
  alternates: { canonical: "/guias" },
  openGraph: {
    type: "website",
    url: "/guias",
    title: "Guias Kora: presença em IA e automação",
    description:
      "Respostas diretas sobre como ser encontrado por Google e IAs e automatizar atendimento com segurança.",
  },
};

const groupOrder: GuideGroup[] = ["fundamentos", "clinicas"];

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Guias Kora",
  itemListElement: guides.map((g, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/guias/${g.slug}`,
    name: g.title,
  })),
};

export default function GuiasIndexPage() {
  return (
    <div className="container-page pt-32 pb-24 sm:pt-36">
      <JsonLd data={itemListJsonLd} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: site.name, url: `${site.url}/` },
          { name: "Guias", url: `${site.url}/guias` },
        ])}
      />

      <header className="max-w-2xl">
        <p className="eyebrow">Guias</p>
        <h1 className="display mt-4 text-[length:var(--fs-h1)] text-foreground">
          Presença em IA e automação, explicadas sem enrolação
        </h1>
        <p className="mt-5 leading-relaxed text-foreground-muted">
          Artigos práticos da Kora sobre arquitetura web, otimização para mecanismos de resposta com
          IA e automação segura de atendimento para empresas brasileiras.
        </p>
      </header>

      <div className="kora-beam mt-10" aria-hidden />

      <div className="mt-12 space-y-14">
        {groupOrder.map((group) => {
          const items = guides.filter((g) => g.group === group);
          if (items.length === 0) return null;
          return (
            <section key={group} aria-labelledby={`group-${group}`}>
              <h2
                id={`group-${group}`}
                className="font-mono text-xs uppercase tracking-[0.08em] text-copper-light"
              >
                {groupLabels[group]}
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {items.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guias/${g.slug}`}
                      className="group flex h-full flex-col rounded-[20px] border border-white/[0.08] bg-surface p-6 transition hover:border-white/[0.18] hover:bg-surface-elev"
                    >
                      <h3 className="text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-copper-light">
                        {g.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-foreground-muted">
                        {g.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
