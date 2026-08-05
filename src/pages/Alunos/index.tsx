import {
  Box,
  Button,
  Flex,
  Heading,
} from "@chakra-ui/react";

import { LuPlus } from "react-icons/lu";

import { StudentFilters } from "./StudentFilters.tsx";
import { StudentsTable } from "./StudentsTable";

export default function Alunos() {
  return (
    <Box>

      <Flex
        justify="space-between"
        align="center"
        mb={6}
      >
        <Heading size="xl" color='blue'>
          Alunos
        </Heading>

        <Button
          colorPalette="blue"
        >
          <LuPlus />

          Novo aluno
        </Button>
      </Flex>

      <StudentFilters />

      <StudentsTable />

    </Box>
  );
}