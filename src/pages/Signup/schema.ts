// pages/Signup/schema.ts

import { z } from "zod";

export const signupSchema = z
  .object({
    name: z
      .string()
      .min(3, "Nome deve possuir no mínimo 3 caracteres"),

    email: z
      .email("E-mail inválido"),

    password: z
      .string()
      .min(6, "A senha deve possuir no mínimo 6 caracteres"),

    confirmPassword: z.string(),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      path: ["confirmPassword"],
      message: "As senhas são diferentes",
    }
  );

export type SignupFormData = z.infer<typeof signupSchema>;