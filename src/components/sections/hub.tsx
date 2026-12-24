import { ConsentPreferencesButton } from "@/components/tracking/consent-banner";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { type Tool, type ToolTone, hub } from "@/content/hub";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const toneClass: Record<ToolTone, string> = {
  green: "bg-tool-green",
  blue: "bg-tool-blue",
  plum: "bg-tool-plum",
  olive: "bg-tool-olive",
  coral: "bg-coral",
};

export function HubHeader() {
  return (
    <header className="container-page flex items-center justify-between py-6">
      <a href="/" aria-label={`${hub.name}, início`} className="text-2xl font-semibold lowercase">
        <span className="tracking-[-0.04em]">{hub.name}.</span>
      </a>
      <a href="#conversar" className="py-3 text-sm hover:text-foreground-muted">
        {hub.contact.nav}
      </a>
    </header>
  );
}

export function HubIntro() {
  return (
    <section className="container-page grid gap-8 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-12 lg:items-end lg:gap-16">
      <h1 className="display text-balance text-[length:var(--fs-h1)] lg:col-span-7">
        {hub.headline}
      </h1>
      <p className="max-w-prose text-[length:var(--fs-lead)] leading-normal text-foreground-muted lg:col-span-5">
        {hub.intro}
      </p>
    </section>
  );
}

function ToolRow({ tool }: { tool: Tool }) {
  return (
    <li className={cn("text-cream", toneClass[tool.tone])}>
      <TrackedLink
        href={tool.href}
        event={{ event: "cta_click", label: tool.name, location: "hub-tools" }}
        className="group block focus-visible:-outline-offset-4 focus-visible:outline-cream"
      >
        <span className="container-page grid gap-5 py-8 md:grid-cols-[1fr_18rem] md:items-end md:gap-12">
          <span className="block">
            <span className="display-balanced block text-[length:var(--fs-h2)] font-semibold">
              {tool.name}
            </span>
            <span className="mt-2 block text-lg leading-snug">{tool.description}</span>
          </span>
          <span className="block">
            <span className="block font-semibold">{tool.price}</span>
            <span className="block underline underline-offset-4 group-hover:decoration-2">
              {tool.address}
            </span>
          </span>
        </span>
      </TrackedLink>
    </li>
  );
}

export function HubTools() {
  return (
    <ul aria-label={hub.toolsLabel}>
      {hub.tools.map((tool) => (
        <ToolRow key={tool.id} tool={tool} />
      ))}
    </ul>
  );
}

export function HubFooter() {
  return (
    <footer id="conversar" className="bg-ink text-cream">
      <div className="container-page pb-9 pt-16 md:pt-20">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="display-balanced text-[length:var(--fs-h2)] font-semibold">
            {hub.contact.title}
          </h2>
          <TrackedLink
            href={hub.contact.href}
            target="_blank"
            rel="noreferrer"
            event={{ event: "whatsapp_click", label: hub.contact.cta, location: "hub-footer" }}
            className="inline-flex min-h-13 items-center rounded-full bg-cream px-6 font-medium text-ink transition hover:bg-cream/90 focus-visible:outline-cream"
          >
            {hub.contact.cta}
          </TrackedLink>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-cream-faint pt-6 text-sm text-fog">
          <span>
            {hub.name} · CNPJ {site.cnpj} · {site.contact.address.city}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/politica-de-privacidade" className="hover:text-cream">
              Privacidade
            </a>
            <a href="/termos" className="hover:text-cream">
              Termos
            </a>
            <ConsentPreferencesButton className="hover:text-cream" />
          </div>
        </div>
      </div>
    </footer>
  );
}
