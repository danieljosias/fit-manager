import { z } from "zod";

export const studentSchema = z.object({
  name: z
    .string()
    .min(3, "Nome deve possuir no mínimo 3 caracteres"),

  email: z
    .email("E-mail inválido"),

  phone: z
    .string()
    .min(10, "Telefone inválido"),

  cpf: z
    .string()
    .min(11, "CPF inválido"),

  birthDate: z
    .string()
    .min(1, "Data de nascimento é obrigatória"),

  planId: z
    .string()
    .min(1, "Selecione um plano"),

  status: z.enum(["active", "inactive"]),
});

export type StudentFormData = z.infer<typeof studentSchema>;