import { ConsentPreferencesButton } from "@/components/tracking/consent-banner";
import { KoraBrand } from "@/components/ui/kora-brand";
import { site } from "@/content/site";
import { Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-surface">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="/" aria-label={`${site.name}, início`} className="inline-flex items-center">
              <KoraBrand size="md" />
            </a>
            <p className="mt-4 text-sm font-medium text-foreground">
              Design nível produto, software sob medida e automação com IA.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-foreground-subtle">
              {site.description}
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={`Kora no Instagram (${site.social.instagramHandle})`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-foreground-muted transition hover:border-white/[0.2] hover:bg-white/[0.1] hover:text-foreground"
              >
                <Instagram size={16} aria-hidden />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Kora no LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.05] text-foreground-muted transition hover:border-white/[0.2] hover:bg-white/[0.1] hover:text-foreground"
              >
                <Linkedin size={16} aria-hidden />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-foreground-subtle">
              Navegar
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/guias"
                  className="text-foreground-muted transition-colors hover:text-foreground"
                >
                  Guias
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-foreground-subtle">
              Kora
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.ctas.callHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-foreground-muted transition-colors hover:text-foreground"
                >
                  {site.ctas.call}
                </a>
              </li>
              <li>
                <a
                  href={site.ctas.applyHref}
                  className="text-foreground-muted transition-colors hover:text-foreground"
                >
                  {site.ctas.apply}
                </a>
              </li>
              <li>
                <a
                  href={site.toolsPath}
                  className="text-foreground-muted transition-colors hover:text-foreground"
                >
                  Ferramentas próprias
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-[13px] text-foreground-subtle md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name} · {site.legalName} · CNPJ {site.cnpj}
          </span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/politica-de-privacidade" className="transition hover:text-foreground">
              Política de privacidade
            </a>
            <a href="/termos" className="transition hover:text-foreground">
              Termos
            </a>
            <ConsentPreferencesButton className="transition hover:text-foreground" />
          </div>
        </div>
      </div>
    </footer>
  );
}
