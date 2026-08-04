// layouts/DashboardLayout.tsx

import { Flex, Box } from "@chakra-ui/react";
import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";

export function DashboardLayout() {
  return (
    <Flex h="100vh" bg="gray.100">
      <Sidebar />

      <Flex flex="1" direction="column">
        <Header />

        <Box
          as="main"
          flex="1"
          p={6}
          overflowY="auto"
        >
          <Outlet />
        </Box>
      </Flex>
    </Flex>
  );
}