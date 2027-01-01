import { site, whatsappLinkWith } from "./site";

export type Tool = {
  id: string;
  name: string;
  description: string;
  price: string;
  href: string;
  address: string;
  tag: string;
};

const domain = "koraintelligence.com.br";

const subdomain = (id: string) => ({
  id,
  href: `https://${id}.${domain}`,
  address: `${id}.${domain}`,
});

const tools: Tool[] = [
  {
    id: "studio",
    href: site.geoPath,
    address: domain,
    name: "Projetos sob medida: sites, sistemas e automações",
    description:
      "Desenvolvimento de sites de alta conversão, sistemas web próprios e automações com IA para empresas.",
    price: "Escopo fechado",
    tag: "Principal",
  },
  {
    ...subdomain("contrato"),
    name: "Contrato de aluguel de temporada",
    description: "Preenchido com os dados da sua casa e do hóspede, em PDF.",
    price: "R$ 29",
    tag: "Utilitário",
  },
  {
    ...subdomain("curriculo"),
    name: "Currículo para vagas na Gupy",
    description: "Reescrito para a vaga que você escolheu. A nota de 0 a 100 é grátis.",
    price: "R$ 19,90",
    tag: "Utilitário",
  },
  {
    ...subdomain("multa"),
    name: "Recurso de multa",
    description: "Pronto em PDF. Conferir se ainda dá tempo é grátis.",
    price: "R$ 29",
    tag: "Utilitário",
  },
  {
    ...subdomain("radar"),
    name: "Radar de Shorts",
    description: "Acha vídeos de canais pequenos que passaram muito do normal do canal.",
    price: "Grátis",
    tag: "Utilitário",
  },
];

export const hub = {
  name: "Kora",
  tagline: "Ferramentas da Kora",
  description:
    "Além de projetos sob medida para empresas, a Kora mantém utilitários web próprios em produção: contrato de temporada, currículo, recurso de multa e radar de Shorts.",
  headline: "Aplicações próprias em produção.",
  intro: `Além dos projetos sob medida para clientes, mantemos utilitários independentes. Todo endereço terminado em ${domain} é nosso.`,
  toolsLabel: "Ferramentas no ar",
  backLabel: "Ir para o estúdio",
  tools,
  contact: {
    nav: "Conversar",
    title: "Quer construir algo assim?",
    cta: "Chamar no WhatsApp",
    href: whatsappLinkWith(
      "Oi, vim pela página de ferramentas da Kora e quero conversar sobre um projeto.",
    ),
  },
} as const;
