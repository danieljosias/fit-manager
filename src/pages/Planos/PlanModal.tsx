import {
  Button,
  Dialog,
  Field,
  Input,
  Portal,
  Stack,
  Switch,
  Textarea,
} from "@chakra-ui/react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Plan } from "./types";

import {
  planSchema,
  type PlanFormData,
} from "./schema";

interface PlanModalProps {
  open: boolean;
  onClose: () => void;
  plan?: Plan;
}

export function PlanModal({
  open,
  onClose,
}: PlanModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<PlanFormData>({
    resolver: zodResolver(planSchema),

    defaultValues: {
      name: "",
      description: "",
      duration: 30,
      price: 0,
      active: true,
    },
  });

  const active = watch("active");

  async function onSubmit(data: PlanFormData) {
    console.log(data);

    // createPlan(data)

    reset();

    onClose();
  }

  function handleClose() {
    reset();

    onClose();
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(details) => {
        if (!details.open) {
          handleClose();
        }
      }}
    >
      <Portal>
        <Dialog.Backdrop />

        <Dialog.Positioner>

          <Dialog.Content>

            <Dialog.Header>

              <Dialog.Title>
                Novo Plano
              </Dialog.Title>

            </Dialog.Header>

            <Dialog.Body>

              <form
                id="plan-form"
                onSubmit={handleSubmit(onSubmit)}
              >

                <Stack gap={5}>

                  <Field.Root invalid={!!errors.name}>

                    <Field.Label>
                      Nome do plano
                    </Field.Label>

                    <Input
                      placeholder="Ex: Plano Mensal"
                      {...register("name")}
                    />

                    <Field.ErrorText>
                      {errors.name?.message}
                    </Field.ErrorText>

                  </Field.Root>

                  <Field.Root invalid={!!errors.description}>

                    <Field.Label>
                      Descrição
                    </Field.Label>

                    <Textarea
                      placeholder="Descrição do plano"
                      {...register("description")}
                    />

                    <Field.ErrorText>
                      {errors.description?.message}
                    </Field.ErrorText>

                  </Field.Root>

                  <Field.Root invalid={!!errors.duration}>

                    <Field.Label>
                      Duração (dias)
                    </Field.Label>

                    <Input
                      type="number"
                      {...register("duration", {

                      })}
                    />

                    <Field.ErrorText>
                      {errors.duration?.message}
                    </Field.ErrorText>

                  </Field.Root>

                  <Field.Root invalid={!!errors.price}>

                    <Field.Label>
                      Valor (R$)
                    </Field.Label>

                    <Input
                      type="number"
                      step="0.01"
                      {...register("price", {
                      
                      })}
                    />

                    <Field.ErrorText>
                      {errors.price?.message}
                    </Field.ErrorText>

                  </Field.Root>

                  <Field.Root>

                    <Field.Label>
                      Plano ativo
                    </Field.Label>

                    <Switch.Root
                      checked={active}
                      onCheckedChange={(details) =>
                        setValue("active", details.checked)
                      }
                    >
                      <Switch.HiddenInput />

                      <Switch.Control />

                      <Switch.Label>
                        {active ? "Ativo" : "Inativo"}
                      </Switch.Label>

                    </Switch.Root>

                  </Field.Root>

                </Stack>

              </form>

            </Dialog.Body>

            <Dialog.Footer>

              <Button
                variant="outline"
                onClick={handleClose}
              >
                Cancelar
              </Button>

              <Button
                type="submit"
                form="plan-form"
                colorPalette="blue"
                loading={isSubmitting}
              >
                Salvar
              </Button>

            </Dialog.Footer>

            <Dialog.CloseTrigger />

          </Dialog.Content>

        </Dialog.Positioner>

      </Portal>
    </Dialog.Root>
  );
}