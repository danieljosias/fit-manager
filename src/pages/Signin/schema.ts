import { z } from "zod";

export const signinSchema = z.object({
  email: z.email("E-mail inválido"),
  password: z
    .string()
    .min(6, "A senha deve possuir no mínimo 6 caracteres"),
});

export type SigninFormData = z.infer<typeof signinSchema>;