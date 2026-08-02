import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { User, UsersQuery, UsersResponse } from "./usersTypes";
import { getUsers } from "../../api/users.api";

type UsersState = {
  users: User[];
  status: "idle" | "loading" | "succeeded" | "failed";
  total: number;
  error?: string;
};

const initialState: UsersState = {
  users: [],
  status: "idle",
  total: 0,
  error: undefined,
};

export const fetchUsers = createAsyncThunk<
  UsersResponse,
  UsersQuery,
  { rejectValue: string }
>("users/fetchUsers", async (query, thunkAPI) => {
  try {
    return await getUsers(query, thunkAPI.signal);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return thunkAPI.rejectWithValue("Request aborted");
    }
    return thunkAPI.rejectWithValue(
      error instanceof Error ? error.message : "Network error",
    );
  }
});

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.error = undefined;
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.error = undefined;
        state.status = "succeeded";
        state.total = action.payload.total;
        state.users = action.payload.users;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        if (action.payload === "Request aborted") {
          state.status = "idle";
          return;
        }
        state.status = "failed";
        state.error = action.payload ?? action.error.message ?? "Unknown error";
      });
  },
});

export default usersSlice.reducer;
