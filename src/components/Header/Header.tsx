
import {
  Flex,
  Heading,
  Avatar,
  HStack,
  Button,
} from "@chakra-ui/react";

import { useNavigate } from "react-router-dom";

const colorPalette = ["red", "blue", "green", "yellow", "purple", "orange"]

const pickPalette = (name: string) => {
  const index = name.charCodeAt(0) % colorPalette.length
  return colorPalette[index]
}

export function Header() {

  const navigate = useNavigate()

  function handleLogout (){
    navigate('/signin')
  }

  return (
    <Flex
      h="72px"
      bg="white"
      px={8}
      justify="space-between"
      align="center"
      borderBottom="1px"
      borderColor="gray.200"
    >
      <Heading size="md" color="blue.500">
        Fit Manager
      </Heading>
     

      <HStack>
        <Avatar.Root colorPalette={pickPalette("Daniel Josias")}>
          <Avatar.Fallback name="D J" />
        </Avatar.Root>

        <Button
        bg="blue.500"
        onClick={handleLogout}
        >
          Logout
        </Button>
      </HStack>


    </Flex>
  );
}