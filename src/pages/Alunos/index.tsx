import {
  Box,
  Button,
  Flex,
  Heading,
} from "@chakra-ui/react";

import { LuPlus } from "react-icons/lu";

import { StudentFilters } from "./StudentFilters.tsx";
import { StudentsTable } from "./StudentsTable";

import { use, useState } from 'react'
import { StudentModal } from "./StudentModal.tsx";

export default function Alunos() {

  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleOpenModal (){
    setIsModalOpen(true)
  }

  function handleCloseModal(){
    setIsModalOpen(false)
  }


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
          onClick={handleOpenModal}
        >
          <LuPlus />

          Novo aluno
        </Button>
      </Flex>

      <StudentFilters />

      <StudentsTable />

      <StudentModal open={isModalOpen} onClose={handleCloseModal}/>

    </Box>
  );
}