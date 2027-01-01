import { site } from "./site";

export const about = {
  eyebrow: "Quem constrói",
  title: "Você fala direto com quem projeta e programa.",
  body: [
    "A Kora é um estúdio de design de produto, engenharia web e automação com IA baseado em São Paulo. Trabalhamos com empresas que valorizam clareza, velocidade e software bem feito.",
    "Sem intermediários: quem desenha a interface e estrutura a arquitetura participa da conversa desde o primeiro dia.",
  ],
  team: { name: "Equipe Kora", detail: "São Paulo · SP", initial: "K" },
  facts: [
    { label: "Razão social", value: site.legalName },
    { label: "CNPJ", value: site.cnpj },
    {
      label: "Endereço",
      value: `${site.contact.address.street}, ${site.contact.address.city} - ${site.contact.address.state}`,
    },
  ],
} as const;
