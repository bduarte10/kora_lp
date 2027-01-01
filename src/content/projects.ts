export type StudioProject = {
  id: "contrato" | "curriculo" | "multa" | "radar";
  category: string;
  name: string;
  summary: string;
  href: string;
  domain: string;
  tags: string[];
  cta: string;
  previewTitle: string;
  previewBadge: string;
};

export const projectsIntro = {
  eyebrow: "Projetos no ar",
  title: "Não ficamos no slide.",
  titleMuted: "Produtos reais em produção.",
  lead: "Cada projeto abaixo foi desenhado, programado e colocado no ar pela nossa equipe, da experiência no celular à infraestrutura.",
};

export const projects: StudioProject[] = [
  {
    id: "contrato",
    category: "Automação documental",
    name: "Gerador de Contratos em PDF",
    summary:
      "Fluxo guiado que coleta dados das partes, valida cláusulas obrigatórias e gera o contrato pronto em PDF sem retrabalho manual.",
    href: "https://contrato.koraintelligence.com.br",
    domain: "contrato.koraintelligence.com.br",
    tags: ["Formulário inteligente", "PDF automático", "Checkout integrado"],
    cta: "Abrir projeto em produção",
    previewTitle: "Documento pronto em minutos",
    previewBadge: "Em produção",
  },
  {
    id: "curriculo",
    category: "Aplicação web com IA",
    name: "Analisador de Currículos para ATS",
    summary:
      "Aplicação que compara o currículo com a descrição real da vaga, calcula aderência de 0 a 100 e entrega a versão reestruturada.",
    href: "https://curriculo.koraintelligence.com.br",
    domain: "curriculo.koraintelligence.com.br",
    tags: ["IA aplicada", "Scoring 0–100", "Processamento web"],
    cta: "Abrir projeto em produção",
    previewTitle: "Aderência à vaga analisada",
    previewBadge: "Em produção",
  },
  {
    id: "multa",
    category: "Fluxo jurídico & PDF",
    name: "Plataforma de Recurso Administrativo",
    summary:
      "Checagem automática de prazo legal combinada com preenchimento guiado e geração de documento técnico pronto para protocolo.",
    href: "https://multa.koraintelligence.com.br",
    domain: "multa.koraintelligence.com.br",
    tags: ["Regras de prazo", "UX guiada", "Geração de PDF"],
    cta: "Abrir projeto em produção",
    previewTitle: "Validação & peça técnica",
    previewBadge: "Em produção",
  },
  {
    id: "radar",
    category: "Monitoramento de dados",
    name: "Radar de Anomalias em Vídeo",
    summary:
      "Ferramenta de coleta e comparação que identifica vídeos fora da curva em canais pequenos e organiza oportunidades em um painel limpo.",
    href: "https://radar.koraintelligence.com.br",
    domain: "radar.koraintelligence.com.br",
    tags: ["Pipeline de dados", "Detecção de outliers", "Painel web"],
    cta: "Abrir projeto em produção",
    previewTitle: "Sinais acima da média do canal",
    previewBadge: "Em produção",
  },
];
