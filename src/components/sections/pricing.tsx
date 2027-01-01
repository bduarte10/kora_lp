import { Reveal } from "@/components/motion/reveal";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { KoraBrand } from "@/components/ui/kora-brand";
import { about } from "@/content/about";
import { hero } from "@/content/hero";
import { offer } from "@/content/offer";
import { site } from "@/content/site";
import { ArrowRight, Check, Instagram, Linkedin } from "lucide-react";

export function Pricing() {
  return (
    <section id="formatos" className="section border-t border-white/[0.06] bg-obsidian">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">{offer.eyebrow}</p>
          <h2 className="display mt-4 max-w-[22ch] text-[length:var(--fs-h1)] text-foreground">
            {offer.sectionTitle}{" "}
            <span className="text-foreground-subtle">{offer.sectionTitleMuted}</span>
          </h2>
          <div className="kora-beam mt-8" aria-hidden />
        </Reveal>

        {/* 3 engagement format cards */}
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {offer.formats.map((format, i) => (
            <Reveal
              key={format.id}
              delay={0.04 * i}
              as="li"
              className="flex h-full flex-col justify-between rounded-[24px] border border-white/[0.08] bg-surface p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-copper-light">
                  {format.timeline}
                </p>
                <h3 className="display-balanced mt-3 text-[length:var(--fs-h3)] text-foreground">
                  {format.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                  {format.description}
                </p>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                {format.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check size={15} className="mt-0.5 shrink-0 text-copper-light" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>

        {/* Entry call + team/legal credentials */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.1] bg-surface p-7 sm:p-10">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-copper/20 blur-3xl"
              />
              <div className="relative z-10">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-copper-light">
                  {offer.ctaCard.kicker}
                </p>
                <h3 className="display-balanced mt-3 text-[length:var(--fs-h2)] text-foreground">
                  {offer.ctaCard.title}
                </h3>
                <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-foreground-muted">
                  {offer.ctaCard.body}
                </p>
              </div>

              <div className="relative z-10 mt-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <TrackedLink
                    href={site.ctas.callHref}
                    target="_blank"
                    rel="noreferrer"
                    event={{
                      event: "whatsapp_click",
                      label: hero.primaryCta,
                      location: "offer-section",
                    }}
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-semibold text-obsidian transition hover:bg-foreground/90"
                  >
                    {hero.primaryCta}
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </TrackedLink>

                  <TrackedLink
                    href={site.ctas.applyHref}
                    event={{
                      event: "cta_click",
                      label: site.ctas.apply,
                      location: "offer-section-apply",
                    }}
                    className="glass-btn inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-medium"
                  >
                    {site.ctas.apply}
                  </TrackedLink>
                </div>
                <p className="mt-4 text-xs text-foreground-subtle">{offer.ctaCard.note}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div
              id="quem-faz"
              className="flex h-full flex-col justify-between rounded-[24px] border border-white/[0.08] bg-surface p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <KoraBrand size="md" />
                  <span className="text-xs font-medium text-foreground-subtle">
                    {about.team.detail}
                  </span>
                </div>
                <p className="mt-4 text-sm font-medium text-foreground">{about.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {about.body[0]}
                </p>

                <dl className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 text-xs">
                  {about.facts.map((fact) => (
                    <div key={fact.label}>
                      <dt className="text-foreground-subtle">{fact.label}</dt>
                      <dd className="mt-0.5 text-foreground-muted">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 pt-2">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Kora no Instagram"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/[0.1] px-4 text-xs font-medium text-foreground-muted transition hover:border-white/[0.2] hover:text-foreground"
                >
                  <Instagram size={14} aria-hidden />
                  {site.social.instagramHandle}
                </a>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Kora no LinkedIn"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/[0.1] px-4 text-xs font-medium text-foreground-muted transition hover:border-white/[0.2] hover:text-foreground"
                >
                  <Linkedin size={14} aria-hidden />
                  LinkedIn
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
