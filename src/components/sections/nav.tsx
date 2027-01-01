"use client";

import { KoraBrand } from "@/components/ui/kora-brand";
import { site } from "@/content/site";
import { pushEvent } from "@/lib/gtm";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <div
        className={cn(
          "glass-bar mx-auto flex h-[58px] max-w-[1240px] items-center justify-between rounded-full px-4 transition-shadow duration-300 sm:h-[60px] sm:px-5",
          scrolled || open ? "shadow-[var(--shadow-lg)]" : "",
        )}
      >
        <a
          href="/"
          className="flex min-h-11 items-center rounded-full px-1 focus-visible:outline-copper-light"
          aria-label={`${site.name}, início`}
          onClick={() => setOpen(false)}
        >
          <KoraBrand />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-foreground-muted transition-colors duration-200 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.ctas.callHref}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              pushEvent({ event: "whatsapp_click", label: site.ctas.call, location: "nav" })
            }
            className="hidden min-h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-foreground px-4 text-sm font-semibold text-obsidian transition hover:bg-foreground/90 lg:inline-flex"
          >
            {site.ctas.call}
            <ArrowUpRight size={15} aria-hidden />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06] text-foreground transition hover:bg-white/[0.12] lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Fechar menu ao tocar fora"
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 cursor-default bg-obsidian/55 backdrop-blur-sm lg:hidden"
          />
          <div
            id="mobile-nav-panel"
            className="glass-bar mx-auto mt-2.5 max-w-[1240px] rounded-[24px] p-4 lg:hidden"
          >
            <nav aria-label="Menu móvel" className="flex flex-col gap-1">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-foreground transition hover:bg-white/[0.08]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/guias"
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-foreground-muted transition hover:bg-white/[0.08] hover:text-foreground"
              >
                Guias
              </a>
              <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.08] pt-3">
                <a
                  href={site.ctas.callHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    setOpen(false);
                    pushEvent({
                      event: "whatsapp_click",
                      label: site.ctas.call,
                      location: "nav-mobile",
                    });
                  }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-obsidian transition hover:bg-foreground/90"
                >
                  {site.ctas.call}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
                <a
                  href={site.ctas.applyHref}
                  onClick={() => setOpen(false)}
                  className="glass-btn inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-medium"
                >
                  {site.ctas.apply}
                </a>
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
