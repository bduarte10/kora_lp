"use client";

import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { pushEvent } from "@/lib/gtm";
import { ArrowRight } from "lucide-react";

export function FinalCtaWhatsApp() {
  return (
    <a
      href={site.ctas.callHref}
      target="_blank"
      rel="noreferrer"
      onClick={() =>
        pushEvent({ event: "whatsapp_click", label: hero.primaryCta, location: "final-cta-call" })
      }
      className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 text-[15px] font-semibold text-obsidian transition hover:bg-foreground/90 sm:w-auto"
    >
      {hero.primaryCta}
      <ArrowRight
        size={16}
        aria-hidden
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </a>
  );
}
