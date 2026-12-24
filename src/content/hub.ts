import { site, whatsappLinkWith } from "./site";

export type ToolTone = "green" | "blue" | "plum" | "olive" | "coral";

export type Tool = {
  id: string;
  name: string;
  description: string;
  price: string;
  href: string;
  address: string;
  tone: ToolTone;
};

const domain = "koraintelligence.com.br";

const subdomain = (id: string) => ({
  id,
  href: `https://${id}.${domain}`,
  address: `${id}.${domain}`,
});

const tools: Tool[] = [
  {
    ...subdomain("contrato"),
    name: "Contrato de aluguel de temporada",
    description: "Preenchido com os dados da sua casa e do hóspede, em PDF.",
    price: "R$ 29",
    tone: "green",
  },
  {
    ...subdomain("curriculo"),
    name: "Currículo para vagas na Gupy",
    description: "Reescrito para a vaga que você escolheu. A nota de 0 a 100 é grátis.",
    price: "R$ 19,90",
    tone: "blue",
  },
  {
    ...subdomain("multa"),
    name: "Recurso de multa",
    description: "Pronto em PDF. Conferir se ainda dá tempo é grátis.",
    price: "R$ 29",
    tone: "plum",
  },
  {
    ...subdomain("radar"),
    name: "Radar de Shorts",
    description: "Acha vídeos de canais pequenos que passaram muito do normal do canal.",
    price: "Grátis",
    tone: "olive",
  },
  {
    id: "geo",
    href: site.geoPath,
    address: `${domain}${site.geoPath}`,
    name: "Clínicas nas respostas da IA",
    description:
      "Trabalho mensal para clínicas odontológicas aparecerem no Google, no Maps e na IA.",
    price: `A partir de ${site.pricing.monthlyFrom} por mês`,
    tone: "coral",
  },
];

export const hub = {
  name: "Kora",
  tagline: "Ferramentas para problemas específicos",
  description:
    "A Kora cria ferramentas para problemas específicos: contrato de temporada, currículo para vagas na Gupy, recurso de multa, radar de Shorts e presença de clínicas na IA.",
  headline: "A gente cria ferramentas para problemas específicos.",
  intro: `Somos a Kora, de São Paulo. Cada ferramenta resolve uma coisa só. Se o endereço termina em ${domain}, ela é nossa.`,
  toolsLabel: "Ferramentas no ar",
  tools,
  contact: {
    nav: "Conversar",
    title: "Precisa de algo assim?",
    cta: "Chama a gente no WhatsApp",
    href: whatsappLinkWith("Oi, vim pelo site da Kora e preciso de uma ferramenta."),
  },
} as const;
