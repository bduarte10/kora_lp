import { z } from "zod";

export const segmentOptions = [
  "Site ou landing page",
  "Sistema web sob medida",
  "Automação com IA / WhatsApp",
  "MVP ou produto digital",
  "SEO & presença em IA",
] as const;

// Mantém as chaves originais (clinic, location) para compatibilidade com scripts/lead-webhook.gs.
export const leadFieldsSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome").max(120),
  clinic: z.string().trim().min(2, "Informe o nome da empresa").max(160),
  phone: z
    .string()
    .trim()
    .max(20)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe o WhatsApp com DDD"),
  location: z.string().trim().min(3, "Informe sua cidade ou objetivo").max(160),
  segment: z.string().max(80).optional(),
  website: z.string().max(200).optional(),
});

const trackedText = z.string().max(300).optional();

export const attributionSchema = z.object({
  utm_source: trackedText,
  utm_medium: trackedText,
  utm_campaign: trackedText,
  utm_term: trackedText,
  utm_content: trackedText,
  gclid: trackedText,
  gbraid: trackedText,
  wbraid: trackedText,
  fbclid: trackedText,
  msclkid: trackedText,
  li_fat_id: trackedText,
  landing_page: trackedText,
  referrer: trackedText,
});

export const leadSchema = leadFieldsSchema.extend({
  id: z.string().uuid(),
  source: z.string().max(80).optional(),
  attribution: attributionSchema.optional(),
});

export type LeadFields = z.infer<typeof leadFieldsSchema>;
export type Lead = z.infer<typeof leadSchema>;
export type Attribution = z.infer<typeof attributionSchema>;
