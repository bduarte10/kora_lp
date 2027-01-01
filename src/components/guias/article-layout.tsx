import { JsonLd } from "@/components/seo/json-ld";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { relatedGuides } from "@/content/guias/registry";
import type { Guide } from "@/content/guias/registry";
import { site, whatsappLinkWith } from "@/content/site";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Link from "next/link";

const whatsappLabel = "Falar no WhatsApp";

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function ArticleLayout({ guide }: { guide: Guide }) {
  const url = `${site.url}/guias/${guide.slug}`;
  const related = relatedGuides(guide.slug);
  const whatsapp = whatsappLinkWith(
    `Oi! Li o guia "${guide.title}" no site da Kora e quero conversar sobre um projeto.`,
  );

  return (
    <article className="container-page pt-32 pb-24 sm:pt-36">
      <JsonLd
        data={buildArticleJsonLd({
          title: guide.title,
          description: guide.description,
          url,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified,
        })}
      />
      <JsonLd data={buildFaqJsonLd(guide.faq)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: site.name, url: `${site.url}/` },
          { name: "Guias", url: `${site.url}/guias` },
          { name: guide.title, url },
        ])}
      />

      <div className="mx-auto max-w-2xl">
        <nav aria-label="Navegação estrutural" className="text-sm text-foreground-subtle">
          <Link href="/" className="hover:text-foreground">
            {site.name}
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/guias" className="hover:text-foreground">
            Guias
          </Link>
        </nav>

        <h1 className="display mt-4 text-[length:var(--fs-h1)] text-foreground">{guide.title}</h1>

        <p className="mt-4 text-sm text-foreground-subtle">
          Atualizado em {formatDate(guide.dateModified)} · Kora
        </p>

        <div className="mt-8 rounded-[20px] border border-copper-light/30 bg-copper/15 p-6">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-copper-light">
            Resposta rápida
          </p>
          <p className="mt-2 leading-relaxed text-foreground">{guide.tldr}</p>
        </div>

        <div className="mt-6">
          <guide.Content />
        </div>

        <section aria-labelledby="faq-heading" className="mt-14 border-t border-white/[0.08] pt-10">
          <h2 id="faq-heading" className="display-balanced text-[length:var(--fs-h2)]">
            Perguntas frequentes
          </h2>
          <dl className="mt-6 space-y-6">
            {guide.faq.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-foreground">{item.q}</dt>
                <dd className="mt-2 leading-relaxed text-foreground-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-[24px] border border-white/[0.08] bg-surface p-8 text-center">
          <p className="display-balanced text-[length:var(--fs-h3)] text-foreground">
            Quer tirar um site, sistema ou automação do papel?
          </p>
          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-foreground-muted">
            A Kora projeta e desenvolve sites de conversão, sistemas web sob medida e automações com
            IA, com escopo fechado e código 100% seu.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href="/diagnostico"
              event={{ event: "cta_click", label: site.ctas.apply, location: "guide-end" }}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-semibold text-obsidian transition hover:bg-foreground/90"
            >
              {site.ctas.apply}
            </TrackedLink>
            <TrackedLink
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              event={{ event: "whatsapp_click", label: whatsappLabel, location: "guide-end" }}
              className="glass-btn inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-medium"
            >
              {whatsappLabel}
            </TrackedLink>
          </div>
        </section>

        {related.length > 0 ? (
          <section
            aria-labelledby="related-heading"
            className="mt-14 border-t border-white/[0.08] pt-10"
          >
            <h2
              id="related-heading"
              className="font-mono text-xs uppercase tracking-[0.08em] text-foreground-subtle"
            >
              Guias relacionados
            </h2>
            <ul className="mt-4 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/guias/${r.slug}`}
                    className="font-medium text-foreground transition-colors hover:text-copper-light"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
