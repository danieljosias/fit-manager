import {
  Badge,
  Box,
  Button,
  Flex,
  Icon,
  Image,
  Stack,
  Text,
} from "@chakra-ui/react";

import {
  LuDumbbell,
  LuPencil,
  LuTrash2,
} from "react-icons/lu";

import type { Exercise } from "./types";

interface ExerciseCardProps {
  exercise: Exercise;
  onEdit: (exercise: Exercise) => void;
  onDelete: (id: string) => void;
}

export function ExerciseCard({
  exercise,
  onEdit,
  onDelete,
}: ExerciseCardProps) {
  function difficultyColor() {
    switch (exercise.difficulty) {
      case "Iniciante":
        return "green";

      case "Intermediário":
        return "yellow";

      case "Avançado":
        return "red";

      default:
        return "gray";
    }
  }

  return (
    <Box
      bg="white"
      rounded="xl"
      overflow="hidden"
      borderWidth="1px"
      transition=".2s"
      _hover={{
        transform: "translateY(-5px)",
        shadow: "lg",
      }}
    >
      {/* Imagem */}

      {exercise.imageUrl ? (
        <Image
          src={exercise.imageUrl}
          alt={exercise.name}
          h="180px"
          w="100%"
          objectFit="cover"
        />
      ) : (
        <Flex
          h="180px"
          bg="gray.100"
          justify="center"
          align="center"
        >
          <Icon
            as={LuDumbbell}
            boxSize={12}
            color="gray.400"
          />
        </Flex>
      )}

      <Stack
        p={5}
        gap={4}
      >
        <Flex
          justify="space-between"
          align="center"
        >
          <Text
            fontSize="lg"
            fontWeight="bold"
          >
            {exercise.name}
          </Text>

          <Badge colorPalette="blue">
            {exercise.active ? "Ativo" : "Inativo"}
          </Badge>
        </Flex>

        <Box>
          <Text
            fontSize="sm"
            color="gray.500"
          >
            Grupo Muscular
          </Text>

          <Text fontWeight="medium">
            {exercise.muscleGroup}
          </Text>
        </Box>

        <Box>
          <Text
            fontSize="sm"
            color="gray.500"
          >
            Equipamento
          </Text>

          <Text fontWeight="medium">
            {exercise.equipment}
          </Text>
        </Box>

        <Flex
          justify="space-between"
          align="center"
        >
          <Badge colorPalette={difficultyColor()}>
            {exercise.difficulty}
          </Badge>
        </Flex>

        <Flex gap={3}>
          <Button
            flex="1"
            variant="outline"
            onClick={() => onEdit(exercise)}
          >
            <LuPencil />

            Editar
          </Button>

          <Button
            colorPalette="red"
            variant="subtle"
            onClick={() => onDelete(exercise.id)}
          >
            <LuTrash2 />
          </Button>
        </Flex>
      </Stack>
    </Box>
  );
}