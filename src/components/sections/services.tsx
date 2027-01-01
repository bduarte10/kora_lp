import { Reveal } from "@/components/motion/reveal";
import { services, servicesIntro } from "@/content/services";

export function Services() {
  return (
    <section id="servicos" className="section border-t border-white/[0.06] bg-obsidian">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">{servicesIntro.eyebrow}</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className="display text-[length:var(--fs-h1)] text-foreground lg:col-span-6">
              {servicesIntro.title}{" "}
              <span className="text-foreground-subtle">{servicesIntro.titleMuted}</span>
            </h2>
            <p className="max-w-[54ch] text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted lg:col-span-6">
              {servicesIntro.lead}
            </p>
          </div>
          <div className="kora-beam mt-8" aria-hidden />
        </Reveal>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={0.03 * i}
              as="li"
              className="flex h-full flex-col justify-between rounded-[24px] border border-white/[0.07] bg-surface p-7 transition-colors hover:border-white/[0.14] hover:bg-surface-elev sm:p-8"
            >
              <div>
                <span className="font-mono text-xs font-medium tracking-[0.08em] text-copper-light tabular-nums">
                  {service.index}
                </span>
                <h3 className="display-balanced mt-4 text-[length:var(--fs-h3)] text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground-muted">
                  {service.description}
                </p>
              </div>
              <p className="mt-7 border-t border-white/[0.07] pt-4 text-xs font-medium text-foreground-subtle">
                {service.tag}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
