import { ConsentPreferencesButton } from "@/components/tracking/consent-banner";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { KoraBrand } from "@/components/ui/kora-brand";
import { type Tool, hub } from "@/content/hub";
import { site } from "@/content/site";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function HubHeader() {
  return (
    <header className="px-4 pt-3.5 sm:px-6 sm:pt-4">
      <div className="glass-bar mx-auto flex h-[58px] max-w-[1240px] items-center justify-between gap-4 rounded-full px-4 sm:h-[60px] sm:px-5">
        <a href="/" aria-label={`${site.name}, início`} className="inline-flex items-center">
          <KoraBrand />
        </a>
        <div className="flex items-center gap-3">
          <a
            href={site.geoPath}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-foreground-muted transition hover:text-foreground"
          >
            <ArrowLeft size={15} aria-hidden />
            {hub.backLabel}
          </a>
        </div>
      </div>
    </header>
  );
}

export function HubIntro() {
  return (
    <section className="container-page pt-16 pb-10 sm:pt-24 sm:pb-14">
      <p className="eyebrow">{hub.tagline}</p>
      <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h1 className="display text-[length:var(--fs-h1)] text-foreground lg:col-span-7">
          {hub.headline}
        </h1>
        <p className="max-w-prose text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted lg:col-span-5">
          {hub.intro}
        </p>
      </div>
      <div className="kora-beam mt-10" aria-hidden />
    </section>
  );
}

function ToolRow({ tool }: { tool: Tool }) {
  const isPrimary = tool.id === "geo";
  return (
    <li>
      <TrackedLink
        href={tool.href}
        event={{ event: "cta_click", label: tool.name, location: "hub-tools" }}
        className="group flex flex-col justify-between gap-6 rounded-[24px] border border-white/[0.08] bg-surface p-6 transition hover:border-white/[0.18] hover:bg-surface-elev sm:flex-row sm:items-end sm:p-8"
      >
        <div>
          <span
            className={
              isPrimary
                ? "inline-block rounded-full bg-copper/20 px-3 py-1 text-xs font-medium text-copper-light"
                : "inline-block rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-foreground-subtle"
            }
          >
            {tool.tag}
          </span>
          <h2 className="display-balanced mt-3 text-[length:var(--fs-h2)] text-foreground transition-colors group-hover:text-copper-light">
            {tool.name}
          </h2>
          <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-foreground-muted">
            {tool.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
          <div className="sm:text-right">
            <p className="text-base font-semibold text-foreground">{tool.price}</p>
            <p className="text-sm text-foreground-subtle">{tool.address}</p>
          </div>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.05] text-foreground transition group-hover:bg-foreground group-hover:text-obsidian">
            <ArrowUpRight size={16} aria-hidden />
          </span>
        </div>
      </TrackedLink>
    </li>
  );
}

export function HubTools() {
  return (
    <section className="container-page pb-20">
      <ul aria-label={hub.toolsLabel} className="space-y-4">
        {hub.tools.map((tool) => (
          <ToolRow key={tool.id} tool={tool} />
        ))}
      </ul>
    </section>
  );
}

export function HubFooter() {
  return (
    <footer id="conversar" className="border-t border-white/[0.08] bg-surface text-foreground">
      <div className="container-page py-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="display-balanced text-[length:var(--fs-h2)]">{hub.contact.title}</h2>
          <TrackedLink
            href={hub.contact.href}
            target="_blank"
            rel="noreferrer"
            event={{ event: "whatsapp_click", label: hub.contact.cta, location: "hub-footer" }}
            className="inline-flex min-h-12 items-center rounded-full bg-foreground px-7 text-sm font-semibold text-obsidian transition hover:bg-foreground/90"
          >
            {hub.contact.cta}
          </TrackedLink>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-foreground-subtle">
          <span>
            {hub.name} · CNPJ {site.cnpj} · {site.contact.address.city}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/politica-de-privacidade" className="hover:text-foreground">
              Privacidade
            </a>
            <a href="/termos" className="hover:text-foreground">
              Termos
            </a>
            <ConsentPreferencesButton className="hover:text-foreground" />
          </div>
        </div>
      </div>
    </footer>
  );
}
