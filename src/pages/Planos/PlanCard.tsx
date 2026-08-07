import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  Icon,
  Stack,
  Text,
} from "@chakra-ui/react";

import {
  LuCheck,
  LuPencil,
  LuTrash,
} from "react-icons/lu";

import type { Plan } from "./types";

interface PlanCardProps {
  plan: Plan;
  onEdit: (plan: Plan) => void;
  onDelete: (id: string) => void;
}

export function PlanCard({
  plan,
  onEdit,
  onDelete,
}: PlanCardProps) {
  return (
    <Box
      bg="white"
      rounded="xl"
      shadow="sm"
      borderWidth="1px"
      overflow="hidden"
      transition=".2s"
      _hover={{
        shadow: "lg",
        transform: "translateY(-4px)",
      }}
    >
      {/* Barra superior colorida */}
      <Box
        h="6px"
        bg={`${plan.color}.500`}
      />

      <Stack p={6} gap={5}>

        {/* Cabeçalho */}
        <Flex
          justify="space-between"
          align="center"
        >
          <Heading size="lg">
            {plan.name}
          </Heading>

          <Badge
            colorPalette="gray"
            rounded="full"
            px={3}
            py={1}
          >
            {plan.students} alunos
          </Badge>
        </Flex>

        {/* Preço */}
        <Flex align="end">
          <Text
            fontSize="4xl"
            fontWeight="bold"
            color={`${plan.color}.500`}
          >
            R$ {plan.price.toFixed(2)}
          </Text>

          <Text
            mb={2}
            color="gray.500"
          >
            /mês
          </Text>
        </Flex>

        {/* Benefícios */}
        <Stack gap={3}>
          {plan.benefits.map((benefit) => (
            <Flex
              key={benefit}
              align="center"
              gap={2}
            >
              <Icon
                as={LuCheck}
                color={`${plan.color}.500`}
              />

              <Text color="gray.600">
                {benefit}
              </Text>
            </Flex>
          ))}
        </Stack>

        {/* Rodapé */}
        <Stack
          mt={4}
          gap={2}
        >
          <Button
            variant="outline"
            onClick={() => onEdit(plan)}
          >
            <LuPencil />

            Editar
          </Button>

          <Button
            colorPalette="red"
            variant="subtle"
            onClick={() => onDelete(plan.id)}
          >
            <LuTrash />

            Excluir
          </Button>
        </Stack>

      </Stack>
    </Box>
  );
}