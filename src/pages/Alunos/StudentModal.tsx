import {
  Button,
  Dialog,
  Field,
  Input,
  NativeSelect,
  Portal,
  Stack,
} from "@chakra-ui/react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  studentSchema,
  type StudentFormData,
} from "./schema";

interface StudentModalProps {
  open: boolean;
  onClose: () => void;
}

export function StudentModal({
  open,
  onClose,
}: StudentModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),

    defaultValues: {
      name: "",
      email: "",
      phone: "",
      cpf: "",
      birthDate: "",
      planId: "",
      status: "active",
    },
  });

  async function onSubmit(data: StudentFormData) {
    console.log(data);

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
                Novo aluno
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <form
                id="student-form"
                onSubmit={handleSubmit(onSubmit)}
              >
                <Stack gap={4}>
                  <Field.Root invalid={!!errors.name}>
                    <Field.Label>
                      Nome
                    </Field.Label>

                    <Input
                      placeholder="Nome completo"
                      {...register("name")}
                    />

                    <Field.ErrorText>
                      {errors.name?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.email}>
                    <Field.Label>
                      E-mail
                    </Field.Label>

                    <Input
                      type="email"
                      placeholder="email@email.com"
                      {...register("email")}
                    />

                    <Field.ErrorText>
                      {errors.email?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.phone}>
                    <Field.Label>
                      Telefone
                    </Field.Label>

                    <Input
                      placeholder="(11) 99999-9999"
                      {...register("phone")}
                    />

                    <Field.ErrorText>
                      {errors.phone?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.cpf}>
                    <Field.Label>
                      CPF
                    </Field.Label>

                    <Input
                      placeholder="000.000.000-00"
                      {...register("cpf")}
                    />

                    <Field.ErrorText>
                      {errors.cpf?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.birthDate}>
                    <Field.Label>
                      Data de nascimento
                    </Field.Label>

                    <Input
                      type="date"
                      {...register("birthDate")}
                    />

                    <Field.ErrorText>
                      {errors.birthDate?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.planId}>
                    <Field.Label>
                      Plano
                    </Field.Label>

                    <NativeSelect.Root>
                      <NativeSelect.Field
                        {...register("planId")}
                      >
                        <option value="">
                          Selecione um plano
                        </option>

                        <option value="mensal">
                          Mensal
                        </option>

                        <option value="trimestral">
                          Trimestral
                        </option>

                        <option value="semestral">
                          Semestral
                        </option>

                        <option value="anual">
                          Anual
                        </option>
                      </NativeSelect.Field>

                      <NativeSelect.Indicator />
                    </NativeSelect.Root>

                    <Field.ErrorText>
                      {errors.planId?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.status}>
                    <Field.Label>
                      Status
                    </Field.Label>

                    <NativeSelect.Root>
                      <NativeSelect.Field
                        {...register("status")}
                      >
                        <option value="active">
                          Ativo
                        </option>

                        <option value="inactive">
                          Inativo
                        </option>
                      </NativeSelect.Field>

                      <NativeSelect.Indicator />
                    </NativeSelect.Root>

                    <Field.ErrorText>
                      {errors.status?.message}
                    </Field.ErrorText>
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
                form="student-form"
                colorPalette="blue"
                loading={isSubmitting}
              >
                Cadastrar
              </Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger />
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}