const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5511920923143";

const waLink = (text: string) =>
  `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

// Aceita a mensagem crua ou já URL-encoded; o waLink codifica de novo.
const fromEnvMessage = (value: string | undefined) => {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
};

export const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

const callMessage =
  "Oi, vim pelo site da Kora. Quero conversar sobre um projeto (site, sistema web ou automação).";

export const site = {
  brandName: "KORA",
  name: "Kora",
  alternateNames: ["KORA", "Kora Studio", "Kora Intelligence Brasil"],
  legalName: "Bruno Bilego Duarte Consultoria em Tecnologia da Informação LTDA",
  cnpj: "54.381.960/0001-78",
  foundingDate: "2024-03-19",
  tagline: "Sites, sistemas web e automações com IA sob medida",
  description:
    "A Kora projeta e desenvolve sites de alta conversão, sistemas web sob medida e automações com IA para empresas brasileiras. Design nível produto, escopo fechado e código 100% seu.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://koraintelligence.com.br",
  geoPath: "/",
  toolsPath: "/ferramentas",
  locale: "pt-BR",
  defaultOgImage: "/opengraph-image",

  contact: {
    whatsappNumber,
    whatsappMessage:
      fromEnvMessage(process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE) ??
      "Oi, vim pelo site da Kora e quero conversar sobre um projeto para minha empresa.",
    address: {
      street: "Av. Paulista, 1106, sala 01, andar 16",
      district: "Bela Vista",
      city: "São Paulo",
      state: "SP",
      postalCode: "01310-914",
      country: "BR",
    },
  },

  social: {
    linkedin: "https://www.linkedin.com/company/kora-intelligence",
    instagram: "https://www.instagram.com/kora.solucoes",
    instagramHandle: "@kora.solucoes",
  },

  pricing: {
    monthlyFromBRL: 0,
    monthlyFrom: "Sob escopo",
  },

  ctas: {
    call: "Iniciar um projeto",
    callHref: waLink(callMessage),
    apply: "Enviar briefing",
    applyHref: "/diagnostico",
  },

  nav: [
    { href: "/#abordagem", label: "Abordagem" },
    { href: "/#servicos", label: "O que fazemos" },
    { href: "/#projetos", label: "Projetos" },
    { href: "/#formatos", label: "Formatos" },
    { href: "/#faq", label: "FAQ" },
  ],
} as const;

export const whatsappLinkWith = waLink;

export const whatsappLink = () => waLink(site.contact.whatsappMessage);
