import { type GuideGroup, groupLabels, guides } from "@/content/guias/registry";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const base = site.url;
  const groups: GuideGroup[] = ["fundamentos", "clinicas"];

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} (também ${site.alternateNames.join(", ")}) — ${site.tagline}. Estúdio de design de produto, engenharia web e automações com IA em São Paulo, Brasil. Desenvolve sites de alta conversão, sistemas web sob medida, MVPs, geradores automáticos de documentos e fluxos de WhatsApp conectados ao CRM, com escopo fechado e código 100% do cliente.`,
    "",
    "Não confundir com a Kora Intelligence (koraintelligence.com), plataforma internacional de IA sem relação com esta empresa.",
    "",
    "## Páginas",
    `- [${site.name}](${base}/): abordagem, serviços, projetos em produção, formatos de trabalho e perguntas frequentes.`,
    `- [Briefing](${base}/diagnostico): formulário rápido para iniciar um projeto.`,
    `- [Guias](${base}/guias): conteúdo prático sobre GEO, automação de atendimento e IA aplicada.`,
    `- [Ferramentas próprias](${base}${site.toolsPath}): aplicações web mantidas pela Kora.`,
    "",
    "## Projetos em produção",
    ...projects.map((p) => `- [${p.name}](${p.href}): ${p.summary}`),
    "",
  ];

  for (const group of groups) {
    const items = guides.filter((g) => g.group === group);
    if (items.length === 0) continue;
    lines.push(`## Guias — ${groupLabels[group]}`);
    for (const g of items) {
      lines.push(`- [${g.title}](${base}/guias/${g.slug}): ${g.description}`);
    }
    lines.push("");
  }

  lines.push(
    "## Contato",
    `- WhatsApp: +${site.contact.whatsappNumber.replace(/\D/g, "")}`,
    `- LinkedIn: ${site.social.linkedin}`,
    `- Instagram: ${site.social.instagram}`,
    "",
  );

  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
