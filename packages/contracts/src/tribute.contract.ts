import { z } from "zod";

// Eras oficiais da saga para o arquivo comemorativo de 50 anos
export const erasEnum = z.enum([
  "Trilogia Original (1977-1983)",
  "Prelúdios (1999-2005)",
  "Sequências (2015-2019)",
  "Séries & Derivados",
]);

// Lados da Força usados na classificação visual e na persistência
export const forceSideEnum = z.enum(["Luz", "Sombrio", "Cinza"]);

// Contrato base de criação compartilhado entre Next.js (Web) e Nest.js (API)
export const tributeSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(3, "O nome de piloto precisa de pelo menos 3 caracteres.")
    .max(80, "Máximo de 80 caracteres."),
  favoriteEra: erasEnum,
  favoriteCharacter: z
    .string()
    .trim()
    .min(2, "Indique a personagem favorita.")
    .max(80, "Máximo de 80 caracteres."),
  releaseYearMemory: z.coerce
    .number({ error: "Introduza um ano válido." })
    .int("Use um ano inteiro.")
    .min(1977, "A saga começou em 1977.")
    .max(2027, "O ano não pode ultrapassar 2027 (50 anos)."),
  message: z
    .string()
    .trim()
    .min(10, "Escreva pelo menos 10 caracteres.")
    .max(280, "Máximo de 280 caracteres."),
  forceSide: forceSideEnum,
});

// Contrato completo retornado pelo backend (Nest.js + Prisma)
export const tributeEntitySchema = tributeSchema.extend({
  id: z.string().uuid(),
  createdAt: z.string().datetime(),
});

// Tipos inferidos a partir dos schemas Zod
export type Era = z.infer<typeof erasEnum>;
export type ForceSide = z.infer<typeof forceSideEnum>;
export type TributeFormData = z.infer<typeof tributeSchema>;
export type Tribute = z.infer<typeof tributeEntitySchema>;
