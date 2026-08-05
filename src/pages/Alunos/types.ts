export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  birthDate: string;
  planId: string;
  status: "active" | "inactive";
  createdAt: Date;
}