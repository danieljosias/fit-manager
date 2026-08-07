// pages/Exercicios/index.tsx

import { useState } from "react";

import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Input,
  NativeSelect,
} from "@chakra-ui/react";

import { LuPlus, } from "react-icons/lu";

import { ExerciseCard } from "./ExerciseCard";
import { ExerciseModal } from "./ExerciseModal"

import type { Exercise } from "./types";

export default function Exercicios() {
  const [open, setOpen] = useState(false);

  const [selectedExercise, setSelectedExercise] =
    useState<Exercise>();

  const [search, setSearch] = useState("");

  const [group, setGroup] = useState("Todos");

  const [exercises] = useState<Exercise[]>([
  {
    id: "1",
    name: "Supino Reto",
    description: "Exercício para desenvolvimento do peitoral.",
    muscleGroup: "Peitoral",
    muscles: ["Peitoral", "Tríceps", "Deltoide anterior"],
    equipment: "Barra",
    difficulty: "Intermediário",
    instructions:
      "Deite no banco, segure a barra com as mãos afastadas na largura dos ombros e empurre até estender os braços.",
    imageUrl: "",
    videoUrl: "",
    active: true,
  },
  {
    id: "2",
    name: "Agachamento Livre",
    description: "Exercício completo para membros inferiores.",
    muscleGroup: "Pernas",
    muscles: ["Quadríceps", "Glúteos", "Posterior de coxa"],
    equipment: "Barra",
    difficulty: "Avançado",
    instructions:
      "Mantenha a coluna reta, desça até aproximadamente 90° e retorne lentamente.",
    imageUrl: "",
    videoUrl: "",
    active: true,
  },
  {
    id: "3",
    name: "Rosca Direta",
    description: "Exercício para desenvolvimento do bíceps.",
    muscleGroup: "Bíceps",
    muscles: ["Bíceps"],
    equipment: "Barra W",
    difficulty: "Iniciante",
    instructions:
      "Flexione os cotovelos até contrair o bíceps e retorne lentamente.",
    imageUrl: "",
    videoUrl: "",
    active: true,
  },
  {
    id: "4",
    name: "Puxada Frontal",
    description: "Exercício para desenvolvimento das costas.",
    muscleGroup: "Costas",
    muscles: ["Latíssimo do dorso", "Bíceps"],
    equipment: "Polia",
    difficulty: "Intermediário",
    instructions:
      "Puxe a barra até a altura do peito mantendo a postura correta.",
    imageUrl: "",
    videoUrl: "",
    active: true,
  },
]);

  const filteredExercises = exercises.filter((exercise) => {
    const matchName = exercise.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchGroup =
      group === "Todos" ||
      exercise.muscleGroup === group;

    return matchName && matchGroup;
  });

  function handleNewExercise() {
    setSelectedExercise(undefined);
    setOpen(true);
  }

  function handleEdit(exercise: Exercise) {
    setSelectedExercise(exercise);
    setOpen(true);
  }

  function handleDelete(id: string) {
    console.log("Excluir:", id);
  }

  return (
    <Box p={6}>
      <Flex
        justify="space-between"
        align="center"
        mb={8}
      >
        <Heading size="xl" color="blue">
          Exercícios
        </Heading>

        <Button
          colorPalette="blue"
          onClick={handleNewExercise}
        >
          <LuPlus />

          Novo Exercício
        </Button>
      </Flex>

      <HStack
        mb={8}
        gap={4}
        align="stretch"
      >
        <Input
          placeholder="Pesquisar exercício..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <NativeSelect.Root width="220px">
          <NativeSelect.Field
            value={group}
            onChange={(e) =>
              setGroup(e.target.value)
            }
          >
            <option>Todos</option>
            <option>Peitoral</option>
            <option>Costas</option>
            <option>Pernas</option>
            <option>Ombros</option>
            <option>Bíceps</option>
            <option>Tríceps</option>
            <option>Abdômen</option>
          </NativeSelect.Field>
        </NativeSelect.Root>
      </HStack>

      <Grid
        templateColumns="repeat(auto-fill, minmax(280px,1fr))"
        gap={6}
      >
        {filteredExercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </Grid>

      <ExerciseModal
        open={open}
        onClose={() => setOpen(false)}
        exercise={selectedExercise}
      />
    </Box>
  );
}