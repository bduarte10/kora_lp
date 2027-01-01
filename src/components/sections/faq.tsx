import { Reveal } from "@/components/motion/reveal";
import { faq } from "@/content/faq";

export function FAQ() {
  return (
    <section id="faq" className="section border-t border-white/[0.06] bg-obsidian">
      <div className="container-narrow">
        <Reveal className="text-center">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2 className="display mt-4 text-[length:var(--fs-h1)] text-foreground">
            Antes de começar,{" "}
            <span className="text-foreground-subtle">talvez você queira saber.</span>
          </h2>
        </Reveal>

        <div className="kora-faq mt-10 space-y-3 sm:mt-12">
          {faq.map((item, idx) => (
            <details key={item.q} open={idx === 0}>
              <summary>{item.q}</summary>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
