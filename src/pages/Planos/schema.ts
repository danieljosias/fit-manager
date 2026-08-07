import { z } from "zod";

export const planSchema = z.object({
  name: z
    .string()
    .min(3, "Nome obrigatório"),

  description: z
    .string()
    .min(5, "Descrição obrigatória"),

  duration: z.coerce
    .number()
    .min(1, "Informe a duração"),

  price: z.coerce.number()
    .min(1, "Preço inválido"),

  active: z.boolean(),
});

export type PlanFormData = z.input<typeof planSchema>;
