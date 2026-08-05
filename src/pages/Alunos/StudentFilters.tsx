import {
  Flex,
  Input,
} from "@chakra-ui/react";

export function StudentFilters() {
  return (
    <Flex gap={4} mb={6}>

      <Input
        placeholder="Pesquisar aluno..."
      />

    </Flex>
  );
}