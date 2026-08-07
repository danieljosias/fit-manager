import { useEffect } from "react";

import {
  Button,
  Dialog,
  Field,
  Input,
  NativeSelect,
  Portal,
  Stack,
  Switch,
  Textarea,
} from "@chakra-ui/react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  exerciseSchema,
  type ExerciseFormData,
} from "./schema";

import type { Exercise } from "./types";

interface ExerciseModalProps {
  open: boolean;
  onClose: () => void;
  exercise?: Exercise;
}

export function ExerciseModal({
  open,
  onClose,
  exercise,
}: ExerciseModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ExerciseFormData>({
    resolver: zodResolver(exerciseSchema),

    defaultValues: {
      name: "",
      description: "",
      muscleGroup: "",
      equipment: "",
      difficulty: "Iniciante",
      instructions: "",
      imageUrl: "",
      videoUrl: "",
      active: true,
    },
  });

  useEffect(() => {
    if (exercise) {
      reset({
        name: exercise.name,
        description: exercise.description,
        muscleGroup: exercise.muscleGroup,
        equipment: exercise.equipment,
        difficulty: exercise.difficulty,
        instructions: exercise.instructions,
        imageUrl: exercise.imageUrl,
        videoUrl: exercise.videoUrl,
        active: exercise.active,
      });
    } else {
      reset();
    }
  }, [exercise, reset]);

  const active = watch("active");

  async function onSubmit(data: ExerciseFormData) {
    console.log(data);

    // TODO
    // createExercise(data)
    // updateExercise(...)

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
                {exercise
                  ? "Editar Exercício"
                  : "Novo Exercício"}
              </Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>

              <form
                id="exercise-form"
                onSubmit={handleSubmit(onSubmit)}
              >
                <Stack gap={5}>

                  <Field.Root invalid={!!errors.name}>
                    <Field.Label>
                      Nome
                    </Field.Label>

                    <Input
                      placeholder="Supino Reto"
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
                      {...register("description")}
                    />

                    <Field.ErrorText>
                      {errors.description?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.muscleGroup}>
                    <Field.Label>
                      Grupo Muscular
                    </Field.Label>

                    <NativeSelect.Root>
                      <NativeSelect.Field
                        {...register("muscleGroup")}
                      >
                        <option value="">
                          Selecione
                        </option>

                        <option>Peitoral</option>
                        <option>Costas</option>
                        <option>Pernas</option>
                        <option>Ombros</option>
                        <option>Bíceps</option>
                        <option>Tríceps</option>
                        <option>Abdômen</option>
                      </NativeSelect.Field>
                    </NativeSelect.Root>

                    <Field.ErrorText>
                      {errors.muscleGroup?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.equipment}>
                    <Field.Label>
                      Equipamento
                    </Field.Label>

                    <Input
                      {...register("equipment")}
                    />

                    <Field.ErrorText>
                      {errors.equipment?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.difficulty}>
                    <Field.Label>
                      Nível
                    </Field.Label>

                    <NativeSelect.Root>
                      <NativeSelect.Field
                        {...register("difficulty")}
                      >
                        <option>Iniciante</option>
                        <option>Intermediário</option>
                        <option>Avançado</option>
                      </NativeSelect.Field>
                    </NativeSelect.Root>
                  </Field.Root>

                  <Field.Root invalid={!!errors.instructions}>
                    <Field.Label>
                      Execução
                    </Field.Label>

                    <Textarea
                      rows={5}
                      {...register("instructions")}
                    />

                    <Field.ErrorText>
                      {errors.instructions?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root>
                    <Field.Label>
                      URL da imagem
                    </Field.Label>

                    <Input
                      {...register("imageUrl")}
                    />
                  </Field.Root>

                  <Field.Root>
                    <Field.Label>
                      URL do vídeo
                    </Field.Label>

                    <Input
                      {...register("videoUrl")}
                    />
                  </Field.Root>

                  <Field.Root>

                    <Field.Label>
                      Exercício ativo
                    </Field.Label>

                    <Switch.Root
                      checked={active}
                      onCheckedChange={(details) =>
                        setValue(
                          "active",
                          details.checked
                        )
                      }
                    >
                      <Switch.HiddenInput />
                      <Switch.Control />
                      <Switch.Label>
                        {active
                          ? "Ativo"
                          : "Inativo"}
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
                form="exercise-form"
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