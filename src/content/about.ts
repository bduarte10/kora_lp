import { site } from "./site";

export const about = {
  eyebrow: "Quem faz",
  title: "A nossa equipe responde pelo seu relatório.",
  body: [
    "A Kora GEO é o serviço da Kora para clínicas odontológicas. O contrato é com a nossa empresa, e a equipe responde pelo relatório da sua clínica.",
    "A pesquisa de setembro que está nesta página foi feita assim: pergunta por pergunta, com data e print.",
  ],
  team: { name: "Equipe Kora", detail: "São Paulo", initial: "K" },
  facts: [
    { label: "Razão social", value: site.legalName },
    { label: "CNPJ", value: site.cnpj },
    {
      label: "Endereço",
      value: `${site.contact.address.street}, ${site.contact.address.city} - ${site.contact.address.state}`,
    },
  ],
} as const;
