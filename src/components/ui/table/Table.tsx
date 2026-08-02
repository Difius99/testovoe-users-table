import { Cell, Container, Line } from "./styled";
import type { TableProps } from "./types";

export default function Table<T>({
  columns,
  onRowClick,
  rows,
  sort,
  onSortChange,
  getRowId,
}: TableProps<T>) {
  return (
    <Container>
      <Line>
        {columns.map((column) => {
          const isTarget =
            !!column.sortField && sort?.sortBy === column.sortField;
          return (
            <Cell
              style={
                column.sortField ? { cursor: "pointer" } : { cursor: "default" }
              }
              key={column.id}
              onClick={
                column.sortField
                  ? () => onSortChange?.(column.sortField!)
                  : undefined
              }
            >
              {column.header}{" "}
              {isTarget &&
                (sort?.order === "asc"
                  ? " ↑"
                  : sort?.order === "desc"
                    ? " ↓"
                    : "")}
            </Cell>
          );
        })}
      </Line>

      {rows.map((row) => {
        const id = getRowId(row);
        return (
          <Line
            key={id}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
          >
            {columns.map((column) => {
              return (
                <Cell key={`${id}-${column.id}`}>{column.accessor(row)}</Cell>
              );
            })}
          </Line>
        );
      })}
    </Container>
  );
}
