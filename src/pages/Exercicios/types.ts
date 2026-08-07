export type Difficulty =
  | "Iniciante"
  | "Intermediário"
  | "Avançado";

export interface Exercise {
  id: string;

  name: string;

  description: string;

  muscleGroup: string;

  muscles: string[];

  equipment: string;

  difficulty: Difficulty;

  instructions: string;

  imageUrl: string;

  videoUrl: string;

  active: boolean;
}