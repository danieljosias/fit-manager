// pages/Exercicios/ExerciseDetails.tsx

import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";

import {
  LuArrowLeft,
  LuDumbbell,
  LuPencil,
  LuPlay,
} from "react-icons/lu";

import { useNavigate } from "react-router-dom";

import type { Exercise } from "./types";

interface ExerciseDetailsProps {
  exercise: Exercise;
  onEdit: (exercise: Exercise) => void;
}

export function ExerciseDetails({
  exercise,
  onEdit,
}: ExerciseDetailsProps) {
  const navigate = useNavigate();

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
      maxW="900px"
      mx="auto"
      p={8}
    >
      <Flex
        justify="space-between"
        mb={8}
      >
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
        >
          <LuArrowLeft />
          Voltar
        </Button>

        <Button
          colorPalette="blue"
          onClick={() => onEdit(exercise)}
        >
          <LuPencil />
          Editar
        </Button>
      </Flex>

      <Box
        bg="white"
        rounded="xl"
        shadow="sm"
        borderWidth="1px"
        overflow="hidden"
      >
        {exercise.imageUrl ? (
          <Image
            src={exercise.imageUrl}
            alt={exercise.name}
            h="350px"
            w="100%"
            objectFit="cover"
          />
        ) : (
          <Flex
            h="350px"
            bg="gray.100"
            justify="center"
            align="center"
          >
            <LuDumbbell size={80} />
          </Flex>
        )}

        <Stack p={8} gap={6}>
          <Flex
            justify="space-between"
            align="center"
          >
            <Heading size="xl">
              {exercise.name}
            </Heading>

            <Badge
              colorPalette={difficultyColor()}
            >
              {exercise.difficulty}
            </Badge>
          </Flex>

          <Separator />

          <Flex gap={16} wrap="wrap">
            <Box>
              <Text
                color="gray.500"
                fontSize="sm"
              >
                Grupo Muscular
              </Text>

              <Text fontWeight="bold">
                {exercise.muscleGroup}
              </Text>
            </Box>

            <Box>
              <Text
                color="gray.500"
                fontSize="sm"
              >
                Equipamento
              </Text>

              <Text fontWeight="bold">
                {exercise.equipment}
              </Text>
            </Box>

            <Box>
              <Text
                color="gray.500"
                fontSize="sm"
              >
                Status
              </Text>

              <Badge
                colorPalette={
                  exercise.active
                    ? "green"
                    : "red"
                }
              >
                {exercise.active
                  ? "Ativo"
                  : "Inativo"}
              </Badge>
            </Box>
          </Flex>

          <Separator />

          <Box>
            <Heading
              size="md"
              mb={2}
            >
              Descrição
            </Heading>

            <Text>
              {exercise?.description}
            </Text>
          </Box>

          <Box>
            <Heading
              size="md"
              mb={2}
            >
              Como executar
            </Heading>

            <Text whiteSpace="pre-line">
              {exercise.instructions}
            </Text>
          </Box>

          <Box>
            <Heading
              size="md"
              mb={2}
            >
              Músculos trabalhados
            </Heading>

            <Flex
              gap={2}
              wrap="wrap"
            >
              {exercise.muscles.map((muscle) => (
                <Badge
                  key={muscle}
                  colorPalette="blue"
                >
                  {muscle}
                </Badge>
              ))}
            </Flex>
          </Box>

          {exercise.videoUrl && (
            <Link
            href={exercise.videoUrl}
              target="_blank"
              rel="noopener noreferrer">

            <Button
              as="a"
              colorPalette="red"
              alignSelf="start"
            >
              <LuPlay />

              Assistir demonstração
            </Button>
            </Link>
          )}
        </Stack>
      </Box>
    </Box>
  );
}