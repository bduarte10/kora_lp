export type HeroCapability = {
  id: "sites" | "sistemas" | "automacoes";
  tabLabel: string;
  windowLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  items: Array<{
    id: string;
    label: string;
    meta: string;
    status: string;
  }>;
  footerLabel: string;
  footerHint: string;
};

const capabilities: HeroCapability[] = [
  {
    id: "sites",
    tabLabel: "Sites",
    windowLabel: "Site comercial · arquitetura de conversão",
    badge: "Interface ilustrativa",
    title: "Landing page rápida, clara e pronta para vender",
    subtitle:
      "Estrutura pensada para carregar em menos de 1s no celular, ranquear no Google e em IAs e converter visitante em conversa real.",
    items: [
      { id: "s1", label: "Carregamento", meta: "Core Web Vitals", status: "LCP 0,8s" },
      { id: "s2", label: "Busca & IA", meta: "Schema + Semântica", status: "SEO & GEO técnico" },
      { id: "s3", label: "Captação", meta: "Rastreamento GTM", status: "WhatsApp + CRM" },
    ],
    footerLabel: "Experiência mobile-first em cada tela",
    footerHint: "Design exclusivo sem template genérico",
  },
  {
    id: "sistemas",
    tabLabel: "Sistemas",
    windowLabel: "Operação interna · substituindo planilhas",
    badge: "Interface ilustrativa",
    title: "Painel central onde sua equipe executa e acompanha",
    subtitle:
      "Fluxos sob medida para tirar pedidos, aprovações, estoque ou atendimento do caos de planilhas e grupos soltos.",
    items: [
      { id: "w1", label: "Pipeline & tarefas", meta: "Regras do seu negócio", status: "Ativo" },
      { id: "w2", label: "Permissões", meta: "Acesso por equipe", status: "Auditável" },
      { id: "w3", label: "Dados ao vivo", meta: "Indicadores limpos", status: "Tempo real" },
    ],
    footerLabel: "Banco de dados e código 100% da sua empresa",
    footerHint: "Cresce conforme a operação escala",
  },
  {
    id: "automacoes",
    tabLabel: "IA & Automação",
    windowLabel: "Fluxo comercial · WhatsApp conectado ao CRM",
    badge: "Interface ilustrativa",
    title: "Menos trabalho repetitivo no atendimento e no backoffice",
    subtitle:
      "Integramos WhatsApp, formulários, agenda e CRM com triagem assistida por IA e passagem limpa para o time humano.",
    items: [
      { id: "a1", label: "Entrada", meta: "WhatsApp ou site", status: "Triagem com IA" },
      { id: "a2", label: "Registro", meta: "Dados estruturados", status: "CRM atualizado" },
      { id: "a3", label: "Handoff", meta: "Contexto pronto", status: "Equipe humana" },
    ],
    footerLabel: "Sem deixar o cliente no vácuo fora do horário",
    footerHint: "Regras claras de aprovação e sigilo",
  },
];

export const hero = {
  eyebrow: "Estúdio de software & IA · São Paulo",
  headlineLines: ["Resolva um gargalo.", "Construa o próximo passo."],
  description:
    "Projetamos e desenvolvemos sites de alta conversão, sistemas web sob medida e automações com IA para empresas que querem vender mais e operar sem planilhas.",
  primaryCta: "Iniciar um projeto",
  secondaryCta: "Ver projetos no ar",
  metaNote: "Conversa técnica gratuita de 20 min · Escopo fechado · Código 100% seu",
  caption:
    "Interfaces ilustrativas do padrão de design e engenharia que entregamos em cada frente.",
  capabilities,
  trustStrip: [
    {
      value: "Código 100% seu",
      label: "repositório, domínio e infraestrutura no nome da sua empresa",
    },
    {
      value: "2 a 8 semanas",
      label: "do desenho das telas à publicação, com entregas visíveis toda semana",
    },
    {
      value: "Design + engenharia",
      label: "você fala direto com quem desenha a interface e programa",
    },
    {
      value: "Escopo fechado",
      label: "valor, etapas e prazo combinados antes de começar",
    },
  ],
} as const;
