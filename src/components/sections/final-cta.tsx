import { Reveal } from "@/components/motion/reveal";
import { FinalCtaWhatsApp } from "@/components/sections/final-cta-whatsapp";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { site } from "@/content/site";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian text-foreground"
    >
      <div className="kora-horizon-bottom" aria-hidden />
      <div className="kora-grain" aria-hidden />

      <div className="container-page relative z-10 py-28 text-center sm:py-36">
        <Reveal className="mx-auto max-w-[740px]">
          <p className="eyebrow">Próximo passo</p>
          <h2 className="display mt-5 text-[length:var(--fs-hero)] text-foreground">
            <span className="block">Tem um problema para resolver?</span>
            <span className="block text-copper-light">Vamos construir.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-balance text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted">
            Conte em 20 minutos o que você quer colocar no ar ou automatizar. Saia da conversa com
            clareza de caminho, prazo e escopo.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
            <FinalCtaWhatsApp />
            <TrackedLink
              href={site.ctas.applyHref}
              event={{
                event: "cta_click",
                label: site.ctas.apply,
                location: "final-cta-application",
              }}
              className="glass-btn inline-flex min-h-12 w-full items-center justify-center rounded-full px-7 text-[15px] font-medium sm:w-auto"
            >
              {site.ctas.apply}
            </TrackedLink>
          </div>

          <p className="mt-5 text-[13px] text-foreground-subtle">
            Conversa técnica gratuita. Sem compromisso.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
