import { useState } from "react";

import {
  Box,
  Button,
  Flex,
  Heading,
} from "@chakra-ui/react";

import { LuPlus } from "react-icons/lu";

import { TeacherFilters } from "./TeacherFilters";
import { TeachersTable } from "./TeachersTable";
import { TeacherModal } from "./TeacherModal";

export default function Professores() {
  const [open, setOpen] = useState(false);

  return (
    <Box>

      <Flex
        justify="space-between"
        align="center"
        mb={6}
      >
        <Heading size="xl" color='blue'>
          Professores
        </Heading>

        <Button
          colorPalette="blue"
          onClick={() => setOpen(true)}
        >
          <LuPlus />

          Novo professor
        </Button>
      </Flex>

      <TeacherFilters />

      <TeachersTable />

      <TeacherModal
        open={open}
        onClose={() => setOpen(false)}
      />

    </Box>
  );
}