// pages/Exercicios/schema.ts

import { z } from "zod";

export const exerciseSchema = z.object({
  name: z
    .string()
    .min(3, "O nome deve ter no mínimo 3 caracteres."),

  description: z
    .string()
    .min(10, "A descrição deve ter no mínimo 10 caracteres."),

  muscleGroup: z
    .string()
    .min(1, "Selecione o grupo muscular."),

  equipment: z
    .string()
    .min(2, "Informe o equipamento."),

  difficulty: z.enum(
    [
      "Iniciante",
      "Intermediário",
      "Avançado",
    ],
    {
      message: "Selecione o nível de dificuldade.",
    }
  ),

  instructions: z
    .string()
    .min(10, "Informe como executar o exercício."),

  imageUrl: z
    .string()
    .url("Informe uma URL válida.")
    .or(z.literal("")),

  videoUrl: z
    .string()
    .url("Informe uma URL válida.")
    .or(z.literal("")),

  active: z.boolean(),
});

export type ExerciseFormData = z.infer<typeof exerciseSchema>;