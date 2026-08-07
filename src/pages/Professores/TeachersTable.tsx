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

export function TeachersTable() {
  return (
    <Table.Root>

      <Table.Header>

        <Table.Row>

          <Table.ColumnHeader>
            Nome
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            CREF
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Especialidade
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Status
          </Table.ColumnHeader>

          <Table.ColumnHeader>
            Ações
          </Table.ColumnHeader>

        </Table.Row>

      </Table.Header>

      <Table.Body>

        <Table.Row>

          <Table.Cell>
            Carlos Silva
          </Table.Cell>

          <Table.Cell>
            123456-G/SP
          </Table.Cell>

          <Table.Cell>
            Musculação
          </Table.Cell>

          <Table.Cell>

            <Badge
              colorPalette="green"
            >
              Ativo
            </Badge>

          </Table.Cell>

          <Table.Cell>

            <IconButton
              aria-label="Visualizar"
              variant="ghost"
              size="sm"
            >
              <LuEye />
            </IconButton>

            <IconButton
              aria-label="Editar"
              variant="ghost"
              size="sm"
            >
              <LuPencil />
            </IconButton>

            <IconButton
              aria-label="Excluir"
              variant="ghost"
              size="sm"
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