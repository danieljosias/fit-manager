import {
  Flex,
  Input,
} from "@chakra-ui/react";

export function TeacherFilters() {
  return (
    <Flex mb={6} gap={4}>
      <Input
        placeholder="Pesquisar professor..."
      />
    </Flex>
  );
}