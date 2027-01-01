export type ApproachStep = {
  id: "diagnostico" | "design" | "engenharia" | "autonomia";
  number: string;
  label: string;
  statement: string;
  description: string;
  visualTitle: string;
  visualBadge: string;
  highlights: Array<{ key: string; value: string }>;
};

export const approach = {
  eyebrow: "A abordagem Kora",
  title: "Do rascunho ao sistema no ar.",
  titleMuted: "Sem surpresa no meio.",
  steps: [
    {
      id: "diagnostico",
      number: "01",
      label: "Diagnóstico",
      statement: "Todo bom sistema começa entendendo o gargalo real.",
      description:
        "Mapeamos onde sua empresa perde tempo, dinheiro ou leads hoje antes de propor qualquer tela, integração ou ferramenta.",
      visualTitle: "Mapa de gargalos & escopo",
      visualBadge: "Interface ilustrativa",
      highlights: [
        { key: "Objetivo", value: "Reduzir atrito e gerar retorno" },
        { key: "Entrada", value: "Processos, planilhas e canais atuais" },
        { key: "Saída", value: "Escopo fechado, etapas e prazo" },
      ],
    },
    {
      id: "design",
      number: "02",
      label: "Design",
      statement: "Desenhamos cada tela antes de escrever uma linha de código.",
      description:
        "Você valida estrutura, visual e experiência no celular e no desktop com clareza antes da engenharia começar.",
      visualTitle: "Protótipo & sistema visual",
      visualBadge: "Interface ilustrativa",
      highlights: [
        { key: "Hierarquia", value: "Leitura clara e CTA sem ruído" },
        { key: "Responsivo", value: "Mobile-first do início ao fim" },
        { key: "Aprovação", value: "Ajustes rápidos antes do build" },
      ],
    },
    {
      id: "engenharia",
      number: "03",
      label: "Engenharia",
      statement: "Transformamos em software rápido que sua equipe usa de verdade.",
      description:
        "Construção limpa em tecnologias modernas, integrações seguras com CRM e WhatsApp e entregas visíveis toda semana.",
      visualTitle: "Build, testes & integrações",
      visualBadge: "Interface ilustrativa",
      highlights: [
        { key: "Stack", value: "Next.js, TypeScript e APIs seguras" },
        { key: "Conexões", value: "WhatsApp, CRM, pagamentos e PDFs" },
        { key: "Qualidade", value: "Performance, SEO e acessibilidade" },
      ],
    },
    {
      id: "autonomia",
      number: "04",
      label: "Autonomia",
      statement: "Vai para o ar pronto para crescer, e a chave fica com você.",
      description:
        "Hospedagem estável, monitoramento e código no seu nome. Você escolhe se segue com nosso suporte ou toca internamente.",
      visualTitle: "Produção & propriedade",
      visualBadge: "Interface ilustrativa",
      highlights: [
        { key: "Domínio", value: "100% no nome da sua empresa" },
        { key: "Código", value: "Repositório entregue sem lock-in" },
        { key: "Evolução", value: "Suporte contínuo opcional" },
      ],
    },
  ] as ApproachStep[],
} as const;
