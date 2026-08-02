import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UsersSortField =
  | "age"
  | "lastName"
  | "firstName"
  | "maidenName"
  | "gender"
  | "email"
  | "phone";

export type SortOrder = "asc" | "desc";

export type UsersTableState = {
  page: number;
  limit: number;
  sortBy: UsersSortField | null;
  order: SortOrder | null;
  search: string;
  gender: "male" | "female" | null;
};

const initialState: UsersTableState = {
  page: 1,
  limit: 10,
  sortBy: null,
  order: null,
  search: "",
  gender: null,
};

function nextSort(
  currentOrder: SortOrder | null,
  currentSortBy: UsersSortField | null,
  clicked: UsersSortField,
): { sortBy: UsersSortField | null; order: SortOrder | null } {
  if (currentSortBy !== clicked) return { sortBy: clicked, order: "asc" };
  if (currentOrder === "asc") return { sortBy: clicked, order: "desc" };
  if (currentOrder === "desc") return { sortBy: null, order: null };
  return { sortBy: clicked, order: "asc" };
}

const usersTableSlice = createSlice({
  name: "usersTable",
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1;
    },
    toggleSort: (state, action: PayloadAction<UsersSortField>) => {
      const next = nextSort(state.order, state.sortBy, action.payload);
      state.sortBy = next.sortBy;
      state.order = next.order;
      state.page = 1;
    },
    clearTable: (state) => {
      state.limit = 10;
      state.order = null;
      state.sortBy = null;
      state.page = 1;
      state.search = "";
      state.gender = null;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 1;
    },
    setGender: (state, action: PayloadAction<"male" | "female" | null>) => {
      state.gender = action.payload;
      state.page = 1;
    },
    clearFilters: (state) => {
      state.search = "";
      state.gender = null;
      state.page = 1;
    },
  },
});

export default usersTableSlice.reducer;
export const {
  setPage,
  setLimit,
  toggleSort,
  clearTable,
  setSearch,
  setGender,
  clearFilters,
} = usersTableSlice.actions;
