import { TrackedLink } from "@/components/tracking/tracked-link";
import { site } from "@/content/site";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Briefing recebido",
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return (
    <section className="container-text py-32 text-center sm:py-40">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-copper/20 text-copper-light">
        <CheckCircle2 size={28} aria-hidden />
      </div>
      <h1 className="display mt-6 text-[length:var(--fs-h1)] text-foreground">
        Recebemos seu briefing.
      </h1>
      <p className="mx-auto mt-5 max-w-[46ch] text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted">
        Vamos olhar seu cenário e chamar você no WhatsApp em até 1 dia útil com os próximos passos.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3">
        <TrackedLink
          href={site.ctas.callHref}
          target="_blank"
          rel="noreferrer"
          event={{ event: "whatsapp_click", location: "thank-you" }}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-semibold text-obsidian transition hover:bg-foreground/90"
        >
          <MessageCircle size={17} aria-hidden />
          Quer adiantar? Chame agora
        </TrackedLink>
        <a
          href="/"
          className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-foreground-muted transition hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden />
          Voltar ao início
        </a>
      </div>
    </section>
  );
}
