import { z } from "zod";

export const teacherSchema = z.object({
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

  cref: z
    .string()
    .min(4, "Informe o CREF"),

  specialties: z
    .array(z.string())
    .min(1, "Selecione pelo menos uma especialidade"),

  status: z.enum([
    "active",
    "inactive",
  ]),
});

export type TeacherFormData =
  z.infer<typeof teacherSchema>;