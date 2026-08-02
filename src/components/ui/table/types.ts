export type SortOrder = "asc" | "desc";

export type TableSortState = {
  sortBy: string | null;
  order: SortOrder | null;
};

type Column<T> = {
  id: string;
  header: React.ReactNode;
  accessor: (row: T) => React.ReactNode;

  sortField?: string;
};

export type TableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  onRowClick?: (row: T) => void;
  getRowId: (row: T) => string | number;

  sort?: TableSortState;
  onSortChange?: (sortField: string) => void;
};
