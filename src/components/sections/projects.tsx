import { Reveal } from "@/components/motion/reveal";
import { TrackedLink } from "@/components/tracking/tracked-link";
import { type StudioProject, projects, projectsIntro } from "@/content/projects";
import { ArrowUpRight, CheckCircle2, FileText, Gauge, Radar, Scale } from "lucide-react";

function ProjectMockup({ project }: { project: StudioProject }) {
  if (project.id === "contrato") {
    return (
      <div className="w-full max-w-[360px] rounded-[20px] bg-ceramic p-5 text-ceramic-ink shadow-[var(--shadow-lg)]">
        <div className="flex items-center justify-between gap-2 border-b border-ceramic-border pb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ceramic-ink">
            <FileText size={14} className="text-copper" aria-hidden />
            {project.previewTitle}
          </span>
          <span className="rounded-full bg-positive-bg-light px-2 py-0.5 text-[11px] font-semibold text-positive-light">
            {project.previewBadge}
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          <div className="rounded-[12px] border border-ceramic-border bg-ceramic-soft px-3.5 py-2.5">
            <p className="text-[11px] text-ceramic-subtle">Locador e locatário</p>
            <p className="mt-0.5 text-xs font-semibold text-ceramic-ink">Dados validados</p>
          </div>
          <div className="rounded-[12px] border border-ceramic-border bg-ceramic-soft px-3.5 py-2.5">
            <p className="text-[11px] text-ceramic-subtle">Cláusulas &amp; caução</p>
            <p className="mt-0.5 text-xs font-semibold text-ceramic-ink">
              Preenchimento automático
            </p>
          </div>
          <div className="flex items-center justify-between rounded-[12px] bg-surface px-3.5 py-2.5 text-foreground">
            <span className="text-xs font-medium">contrato-temporada.pdf</span>
            <span className="text-[11px] font-semibold text-positive">Pronto</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "curriculo") {
    return (
      <div className="w-full max-w-[360px] rounded-[20px] bg-ceramic p-5 text-ceramic-ink shadow-[var(--shadow-lg)]">
        <div className="flex items-center justify-between gap-2 border-b border-ceramic-border pb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ceramic-ink">
            <Gauge size={14} className="text-copper" aria-hidden />
            {project.previewTitle}
          </span>
          <span className="rounded-full bg-positive-bg-light px-2 py-0.5 text-[11px] font-semibold text-positive-light">
            {project.previewBadge}
          </span>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs text-ceramic-subtle">Compatibilidade ATS</p>
            <p className="text-4xl font-semibold tracking-[-0.04em] text-ceramic-ink tabular-nums">
              88<span className="text-lg font-medium text-ceramic-subtle">/100</span>
            </p>
          </div>
          <span className="rounded-full bg-positive-bg-light px-2.5 py-1 text-xs font-semibold text-positive-light">
            Alta aderência
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-ceramic-border">
          <div className="h-full w-[88%] rounded-full bg-copper" />
        </div>
        <p className="mt-3 rounded-[10px] bg-ceramic-soft px-3 py-2 text-xs text-ceramic-muted">
          Termos da vaga alinhados automaticamente à estrutura legível por robôs de recrutamento.
        </p>
      </div>
    );
  }

  if (project.id === "multa") {
    return (
      <div className="w-full max-w-[360px] rounded-[20px] bg-ceramic p-5 text-ceramic-ink shadow-[var(--shadow-lg)]">
        <div className="flex items-center justify-between gap-2 border-b border-ceramic-border pb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ceramic-ink">
            <Scale size={14} className="text-copper" aria-hidden />
            {project.previewTitle}
          </span>
          <span className="rounded-full bg-positive-bg-light px-2 py-0.5 text-[11px] font-semibold text-positive-light">
            {project.previewBadge}
          </span>
        </div>
        <ul className="mt-4 space-y-2.5 text-xs">
          <li className="flex items-center justify-between rounded-[12px] bg-ceramic-soft px-3.5 py-2.5">
            <span className="font-medium text-ceramic-ink">Checagem de prazo legal</span>
            <CheckCircle2 size={15} className="text-positive-light" aria-hidden />
          </li>
          <li className="flex items-center justify-between rounded-[12px] bg-ceramic-soft px-3.5 py-2.5">
            <span className="font-medium text-ceramic-ink">Enquadramento da notificação</span>
            <CheckCircle2 size={15} className="text-positive-light" aria-hidden />
          </li>
          <li className="flex items-center justify-between rounded-[12px] bg-surface px-3.5 py-2.5 text-foreground">
            <span className="font-medium">Recurso técnico em PDF</span>
            <span className="text-[11px] font-semibold text-copper-light">Gerado</span>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[360px] rounded-[20px] border border-white/[0.1] bg-obsidian/80 p-5 text-foreground shadow-[var(--shadow-lg)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <Radar size={14} className="text-copper-light" aria-hidden />
          {project.previewTitle}
        </span>
        <span className="rounded-full bg-positive/15 px-2 py-0.5 text-[11px] font-semibold text-positive">
          {project.previewBadge}
        </span>
      </div>
      <div className="mt-5 flex h-24 items-end gap-2">
        {[24, 30, 22, 36, 28, 92, 34, 48].map((pct, idx) => (
          <div
            key={`${project.id}-${pct}`}
            className="flex-1 rounded-t-md transition-all"
            style={{
              height: `${pct}%`,
              background: idx === 5 ? "rgb(var(--kora-copper-light))" : "rgb(255 255 255 / 0.14)",
            }}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 text-xs">
        <span className="text-foreground-subtle">Outlier detectado</span>
        <span className="font-semibold text-copper-light tabular-nums">4,2× acima da média</span>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projetos" className="section border-t border-white/[0.06] bg-canvas">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow">{projectsIntro.eyebrow}</p>
          <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 className="display text-[length:var(--fs-h1)] text-foreground lg:col-span-6">
              {projectsIntro.title}{" "}
              <span className="text-foreground-subtle">{projectsIntro.titleMuted}</span>
            </h2>
            <p className="max-w-[54ch] text-[length:var(--fs-lead)] leading-relaxed text-foreground-muted lg:col-span-6">
              {projectsIntro.lead}
            </p>
          </div>
          <div className="kora-beam mt-8" aria-hidden />
        </Reveal>

        <div className="mt-10 space-y-5">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={0.04 * i}>
              <article className="grid overflow-hidden rounded-[24px] border border-white/[0.08] bg-surface lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                  <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-copper-light">
                      {project.category}
                    </p>
                    <h3 className="display-balanced mt-3 text-[length:var(--fs-h2)] text-foreground">
                      {project.name}
                    </h3>
                    <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-foreground-muted sm:text-base">
                      {project.summary}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/[0.09] bg-obsidian/45 px-3 py-1 text-xs font-medium text-foreground-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <TrackedLink
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      event={{ event: "cta_click", label: project.name, location: "projects" }}
                      className="glass-btn group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium"
                    >
                      {project.cta}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </TrackedLink>
                    <span className="truncate font-mono text-xs text-foreground-subtle">
                      {project.domain}
                    </span>
                  </div>
                </div>

                <div className="kora-stage-glow relative flex min-h-[280px] items-center justify-center border-t border-white/[0.06] p-6 sm:p-10 lg:col-span-6 lg:border-t-0 lg:border-l">
                  <ProjectMockup project={project} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
