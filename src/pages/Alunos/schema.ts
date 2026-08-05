import { z } from "zod";

export const studentSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  phone: z.string().min(11),
  cpf: z.string().length(11),
  birthDate: z.string(),
  planId: z.string(),
});

export type StudentFormData =
  z.infer<typeof studentSchema>;