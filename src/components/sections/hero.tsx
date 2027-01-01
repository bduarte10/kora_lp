import { HeroAiPreview } from "@/components/sections/hero-ai-preview";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-obsidian text-foreground">
      <div className="kora-horizon-top" aria-hidden />
      <div className="kora-grain" aria-hidden />

      <div className="container-page relative z-10 pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-[980px] text-center">
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1 className="display mt-4 text-[length:var(--fs-hero)] text-foreground">
            {hero.headlineLines.map((line, i) => (
              <span
                key={line}
                className={
                  i === hero.headlineLines.length - 1
                    ? "block text-balance text-copper-light"
                    : "block text-balance"
                }
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="mx-auto mt-5 max-w-[56ch] text-balance text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted">
            {hero.description}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
            <TrackedLink
              href={site.ctas.callHref}
              target="_blank"
              rel="noreferrer"
              event={{ event: "whatsapp_click", label: hero.primaryCta, location: "hero-primary" }}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-semibold text-obsidian transition hover:bg-foreground/90 sm:w-auto"
            >
              {hero.primaryCta}
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden
              />
            </TrackedLink>

            <a
              href="#projetos"
              className="glass-btn inline-flex min-h-12 w-full items-center justify-center rounded-full px-7 text-[15px] font-medium sm:w-auto"
            >
              {hero.secondaryCta}
            </a>
          </div>

          <p className="mt-4 text-[13px] text-foreground-subtle">{hero.metaNote}</p>
        </div>

        <HeroAiPreview />

        <div className="mt-12 border-t border-white/[0.08] pt-8 sm:mt-16">
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {hero.trustStrip.map((item) => (
              <div key={item.value} className="space-y-1">
                <dt className="text-xl font-semibold tracking-[-0.03em] text-foreground">
                  {item.value}
                </dt>
                <dd className="text-[13px] leading-relaxed text-foreground-subtle">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
