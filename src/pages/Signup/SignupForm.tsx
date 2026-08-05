import {
  Box,
  Button,
  Card,
  Heading,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { signupSchema } from "./schema";
import type { SignupFormData } from "./schema";

export function SignupForm() {

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  function onSubmit(data: SignupFormData) {

    console.log(data);

  }

  return (

    <Box
      minH="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      bg="gray.100"
    >

      <Card.Root
        w="420px"
        p={8}
      >

        <Stack gap={6}>

          <Heading size="lg">
            Criar Conta
          </Heading>

          <Box>

            <Input
              placeholder="Nome"
              {...register("name")}
            />

            <Text color="red.500">
              {errors.name?.message}
            </Text>

          </Box>

          <Box>

            <Input
              placeholder="E-mail"
              {...register("email")}
            />

            <Text color="red.500">
              {errors.email?.message}
            </Text>

          </Box>

          <Box>

            <Input
              type="password"
              placeholder="Senha"
              {...register("password")}
            />

            <Text color="red.500">
              {errors.password?.message}
            </Text>

          </Box>

          <Box>

            <Input
              type="password"
              placeholder="Confirmar senha"
              {...register("confirmPassword")}
            />

            <Text color="red.500">
              {errors.confirmPassword?.message}
            </Text>

          </Box>

          <Button
            loading={isSubmitting}
            onClick={handleSubmit(onSubmit)}
          >
            Criar Conta
          </Button>

        </Stack>

      </Card.Root>

    </Box>

  );
}