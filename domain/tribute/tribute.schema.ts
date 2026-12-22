import { z } from "zod";

// um enum
export const erasEnum = z.enum([
  "Trilogia Original (1977-1983)",
  "Prelúdios (1999-2005)",
  "Sequências (2015-2019)",
  "Séries & Derivados",
]);


export const forceSideEnum = z.enum(["Luz", "Sombrio", "Cinza"]);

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

export type TributeFormData = z.infer<typeof tributeSchema>;
