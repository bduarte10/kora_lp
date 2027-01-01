export type StudioService = {
  id: string;
  index: string;
  title: string;
  description: string;
  tag: string;
};

export const servicesIntro = {
  eyebrow: "O que construímos",
  title: "Software desenhado para",
  titleMuted: "o jeito que sua empresa opera.",
  lead: "Sem template genérico nem pacote engessado. Unimos design nível produto e engenharia prática em seis frentes.",
};

export const services: StudioService[] = [
  {
    id: "sites",
    index: "01",
    title: "Sites & Landing Pages",
    description:
      "Páginas rápidas, com posicionamento claro e design editorial que explicam seu valor e transformam visita em oportunidade.",
    tag: "Conversão & marca",
  },
  {
    id: "sistemas",
    index: "02",
    title: "Sistemas Web Sob Medida",
    description:
      "Portais, painéis internos e fluxos de trabalho criados para substituir planilhas frágeis e centralizar a operação.",
    tag: "Operação interna",
  },
  {
    id: "automacoes",
    index: "03",
    title: "Automações & IA Aplicada",
    description:
      "Atendimento assistido no WhatsApp, qualificação automática, geração de documentos e integrações com CRM.",
    tag: "WhatsApp & CRM",
  },
  {
    id: "mvps",
    index: "04",
    title: "MVPs & Produtos Digitais",
    description:
      "Do conceito ao primeiro produto no ar com pagamentos, contas de usuário e arquitetura pronta para evoluir.",
    tag: "Validação rápida",
  },
  {
    id: "seo-geo",
    index: "05",
    title: "SEO Técnico & Presença em IA",
    description:
      "Base estruturada, dados semânticos e conteúdo claro para sua empresa ser encontrada no Google e citada por IAs.",
    tag: "Google & IAs",
  },
  {
    id: "suporte",
    index: "06",
    title: "Evolução & Suporte Contínuo",
    description:
      "Hospedagem monitorada, ajustes rápidos e novas funcionalidades depois do lançamento, sempre que você precisar.",
    tag: "Pós-lançamento",
  },
];
