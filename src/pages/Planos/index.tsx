import { useState } from "react";

import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
} from "@chakra-ui/react";

import { LuPlus } from "react-icons/lu";

import { PlanCard } from "./PlanCard";
import { PlanModal } from "./PlanModal";

import type { Plan } from "./types";

export default function Planos() {
  const [open, setOpen] = useState(false);

  const [selectedPlan, setSelectedPlan] = useState<Plan | undefined>();

  // Dados temporários
  const [plans] = useState<Plan[]>([
    {
      id: "1",
      name: "Mensal",
      description: "Plano Mensal",
      duration: 30,
      price: 120,
      students: 145,
      color: "blue",
      benefits: [
        "Acesso total à academia",
        "App de treinos",
        "1 avaliação física/mês",
        "Suporte por chat",
      ],
      active: true,
      createdAt: new Date(),
    },
    {
      id: "2",
      name: "Trimestral",
      description: "Plano Trimestral",
      duration: 90,
      price: 105,
      students: 108,
      color: "purple",
      benefits: [
        "Tudo do Mensal",
        "2 avaliações físicas",
        "Desconto de 12%",
        "Acesso ao vestiário VIP",
      ],
      active: true,
      createdAt: new Date(),
    },
    {
      id: "3",
      name: "Semestral",
      description: "Plano Semestral",
      duration: 180,
      price: 90,
      students: 72,
      color: "green",
      benefits: [
        "Tudo do Trimestral",
        "3 avaliações físicas",
        "Desconto de 25%",
        "Personal Trainer 2x/sem",
      ],
      active: true,
      createdAt: new Date(),
    },
    {
      id: "4",
      name: "Anual",
      description: "Plano Anual",
      duration: 365,
      price: 75,
      students: 58,
      color: "orange",
      benefits: [
        "Tudo do Semestral",
        "Avaliações ilimitadas",
        "Desconto de 37%",
        "Acesso a todas as aulas",
      ],
      active: true,
      createdAt: new Date(),
    },
  ]);

  function handleNewPlan() {
    setSelectedPlan(undefined);
    setOpen(true);
  }

  function handleEdit(plan: Plan) {
    setSelectedPlan(plan);
    setOpen(true);
  }

  function handleDelete(id: string) {
    console.log("Excluir plano:", id);
  }

  return (
    <Box p={6}>
      <Flex
        justify="space-between"
        align="center"
        mb={8}
      >
        <Heading size="xl" color="blue">
          Planos
        </Heading>

        <Button
          colorPalette="blue"
          onClick={handleNewPlan}
        >
          <LuPlus />

          Novo Plano
        </Button>
      </Flex>

      <Grid
        templateColumns="repeat(auto-fill, minmax(320px, 1fr))"
        gap={6}
      >
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </Grid>

      <PlanModal
        open={open}
        onClose={() => setOpen(false)}
        plan={selectedPlan}
      />
    </Box>
  );
}