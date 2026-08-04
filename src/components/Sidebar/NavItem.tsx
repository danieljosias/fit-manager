// components/Sidebar/NavItem.tsx

import {
  Flex,
  Icon,
  Text,
} from "@chakra-ui/react";


interface NavItemProps {
  icon: any;
  children: string;
}

export function NavItem({
  icon,
  children,
}: NavItemProps) {
  return (
    <Flex
      align="center"
      gap={3}
      px={4}
      py={3}
      rounded="lg"
      cursor="pointer"
      transition=".2s"
      color="black"
      _hover={{
        bg: "blue.500",
        color: "white",
      }}
    >
      <Icon as={icon} />

      <Text>{children}</Text>
    </Flex>
  );
}