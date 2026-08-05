import {
  Badge,
  IconButton,
  Table,
} from "@chakra-ui/react";

import {
  LuEye,
  LuPencil,
  LuTrash,
} from "react-icons/lu";

export function StudentsTable() {
  return (
    <Table.Root>

      <Table.Header>

        <Table.Row>

          <Table.ColumnHeader>
            Nome
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Plano
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Status
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Telefone
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Ações
          </Table.ColumnHeader>

        </Table.Row>

      </Table.Header>

      <Table.Body>

        <Table.Row>

          <Table.Cell>
            João Silva
          </Table.Cell>

          <Table.Cell>
            Mensal
          </Table.Cell>

          <Table.Cell>

            <Badge
              colorPalette="green"
            >
              Ativo
            </Badge>

          </Table.Cell>

          <Table.Cell>
            (11)99999-9999
          </Table.Cell>

          <Table.Cell>

            <IconButton
              aria-label="Visualizar"
              size="sm"
              variant="ghost"
            >
              <LuEye />
            </IconButton>

            <IconButton
              aria-label="Editar"
              size="sm"
              variant="ghost"
            >
              <LuPencil />
            </IconButton>

            <IconButton
              aria-label="Excluir"
              size="sm"
              variant="ghost"
              colorPalette="red"
            >
              <LuTrash />
            </IconButton>

          </Table.Cell>

        </Table.Row>

      </Table.Body>

    </Table.Root>
  );
}