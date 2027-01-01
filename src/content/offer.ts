export type EngagementFormat = {
  id: string;
  timeline: string;
  title: string;
  description: string;
  includes: string[];
};

const formats: EngagementFormat[] = [
  {
    id: "site",
    timeline: "2 a 4 semanas",
    title: "Site ou Landing Page de Conversão",
    description:
      "Para empresas que precisam explicar melhor seu valor, passar mais autoridade no celular e gerar contatos qualificados.",
    includes: [
      "Copy e arquitetura de conversão",
      "Design exclusivo responsivo",
      "Performance e SEO técnico",
      "Rastreamento GTM + WhatsApp",
    ],
  },
  {
    id: "sistema",
    timeline: "3 a 8 semanas",
    title: "Sistema Web ou Automação com IA",
    description:
      "Para substituir planilhas, automatizar atendimento no WhatsApp ou tirar um produto digital do papel com código próprio.",
    includes: [
      "Protótipo navegável antes do código",
      "Painel web ou fluxo sob medida",
      "Integrações com CRM, APIs e IA",
      "Repositório e banco no seu nome",
    ],
  },
  {
    id: "evolucao",
    timeline: "Opcional · mensal",
    title: "Evolução & Suporte Contínuo",
    description:
      "Para times que preferem manter a Kora ao lado após o lançamento para melhorias, novas telas e acompanhamento técnico.",
    includes: [
      "Monitoramento e correções rápidas",
      "Novas funcionalidades por ciclo",
      "Ajustes de conversão e SEO/GEO",
      "Sem fidelidade forçada",
    ],
  },
];

export const offer = {
  eyebrow: "Formatos de projeto",
  sectionTitle: "Escopo fechado.",
  sectionTitleMuted: "Você sabe o que entra antes de começar.",
  title: "Desenvolvimento de sites, sistemas web e automações com IA",
  description:
    "Cada projeto começa com uma conversa técnica gratuita de 20 minutos para entender o gargalo, definir o menor escopo que gera resultado e passar proposta fechada com prazo e investimento.",
  price: "Orçamento sob escopo após conversa técnica gratuita de 20 minutos.",
  formats,
  ctaCard: {
    kicker: "Primeiro passo",
    title: "Comece com uma conversa técnica de 20 min.",
    body: "Sem apresentação genérica. Entendemos seu cenário, dizemos com sinceridade se faz sentido construir agora e enviamos proposta com escopo, etapas e prazo claros.",
    note: "Escopo fechado · Domínio e código 100% seus",
  },
} as const;
