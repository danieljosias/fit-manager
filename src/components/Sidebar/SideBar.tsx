// components/Sidebar/Sidebar.tsx

import { Box, Heading, VStack } from "@chakra-ui/react";
import { NavItem } from "./NavItem";
import { NavLink } from "react-router-dom";
import { Users, BookOpen, CreditCard, Activity, UserStar, BicepsFlexed } from "lucide-react";

export function Sidebar() {
  return (
    <Box
      w="260px"
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      p={5}
    >
      <Heading
        size="md"
        mb={10}
        color="blue.500"
      >
        
      </Heading>

      <VStack  align="stretch">
        <NavLink to="/alunos">
          <NavItem icon={Users}>
            Alunos
          </NavItem>
        </NavLink>

        <NavLink to="/professores">
          <NavItem icon={UserStar}>
            Professores
          </NavItem>
        </NavLink>

        <NavLink to="/planos">
          <NavItem icon={BookOpen}>
            Planos
          </NavItem>
        </NavLink>

         <NavLink to="/exercicios">
          <NavItem icon={BicepsFlexed}>
            Exercícios
          </NavItem>
        </NavLink>

        <NavLink to="/treinos">
          <NavItem icon={Activity}>
            Treinos
          </NavItem>

        </NavLink>
        
        <NavLink to="/pagamentos">
          <NavItem icon={CreditCard}>
            Pagamentos
          </NavItem>
        </NavLink>

       

      </VStack>
    </Box>
  );
}