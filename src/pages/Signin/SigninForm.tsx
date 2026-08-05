import {
  Box,
  Button,
  Card,
  Heading,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";

import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { signinSchema, type SigninFormData } from "./schema";


export function SigninForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  });

  function onSubmit(data: SigninFormData) {
    console.log(data);

    // Aqui será feita a autenticação no Firebase
    
  }

  return (
    <Box
      minH="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
      bg="gray.100"
    >
      <Card.Root w="420px" p={8}>
        <Stack gap={6}>
          <Heading size="lg">
            Entrar
          </Heading>

          <Text color="gray.600">
            Entre com sua conta para acessar o sistema.
          </Text>

          <Box>
            <Input
              placeholder="E-mail"
              {...register("email")}
            />

            <Text color="red.500" fontSize="sm">
              {errors.email?.message}
            </Text>
          </Box>

          <Box>
            <Input
              type="password"
              placeholder="Senha"
              {...register("password")}
            />

            <Text color="red.500" fontSize="sm">
              {errors.password?.message}
            </Text>
          </Box>

          <Button
            colorPalette="blue"
            loading={isSubmitting}
            onClick={handleSubmit(onSubmit)}
          >
            Entrar
          </Button>

          <Text textAlign="center" fontSize="sm">
            Não possui uma conta?{" "}
            <Link to="/signup">
              <Text as="span" color="blue.500" fontWeight="bold">
                Cadastre-se
              </Text>
            </Link>
          </Text>
        </Stack>
      </Card.Root>
    </Box>
  );
}