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
  teacherSchema,
  type TeacherFormData,
} from "./schema";

interface TeacherModalProps {
  open: boolean;
  onClose: () => void;
}

export function TeacherModal({
  open,
  onClose,
}: TeacherModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherSchema),

    defaultValues: {
      name: "",
      email: "",
      phone: "",
      cpf: "",
      cref: "",
      specialties: [],
      status: "active",
    },
  });

  async function onSubmit(data: TeacherFormData) {
    console.log(data);

    // Aqui depois vamos salvar no Firestore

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
                Novo Professor
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>

              <form
                id="teacher-form"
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

                  <Field.Root invalid={!!errors.cref}>
                    <Field.Label>
                      CREF
                    </Field.Label>

                    <Input
                      placeholder="123456-G/SP"
                      {...register("cref")}
                    />

                    <Field.ErrorText>
                      {errors.cref?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root>
                    <Field.Label>
                      Especialidade
                    </Field.Label>

                    <NativeSelect.Root>
                      <NativeSelect.Field
                        onChange={(e) => {
                          register("specialties").onChange({
                            target: {
                              name: "specialties",
                              value: [e.target.value],
                            },
                          });
                        }}
                      >
                        <option value="">
                          Selecione
                        </option>

                        <option value="Musculação">
                          Musculação
                        </option>

                        <option value="Funcional">
                          Funcional
                        </option>

                        <option value="Crossfit">
                          Crossfit
                        </option>

                        <option value="Pilates">
                          Pilates
                        </option>
                      </NativeSelect.Field>

                      <NativeSelect.Indicator />
                    </NativeSelect.Root>

                    <Field.ErrorText>
                      {errors.specialties?.message}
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
                form="teacher-form"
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