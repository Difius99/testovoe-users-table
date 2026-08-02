import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { User } from "./usersTypes";
import { getUserById } from "../../api/users.api";

type UserDetailsState = {
  isOpen: boolean;
  userId: number | null;

  usersData: User | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: UserDetailsState = {
  isOpen: false,
  userId: null,
  usersData: null,
  status: "idle",
  error: undefined,
};

export const fetchUserById = createAsyncThunk<
  User,
  number,
  { rejectValue: string }
>("userDetails/fetchUserById", async (id, thunkAPI) => {
  try {
    return await getUserById(id, thunkAPI.signal);
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return thunkAPI.rejectWithValue("Request aborted");
    }
    return thunkAPI.rejectWithValue(
      error instanceof Error ? error.message : "Network error",
    );
  }
});

const userDetailsSlice = createSlice({
  name: "userDetails",
  initialState,
  reducers: {
    openUserModal: (state, action: PayloadAction<number>) => {
      state.isOpen = true;
      state.userId = action.payload;

      state.usersData = null;
      state.error = undefined;
      state.status = "idle";
    },
    closeUserModal: (state) => {
      state.isOpen = false;
      state.userId = null;
      state.usersData = null;
      state.status = "idle";
      state.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserById.pending, (state) => {
        state.error = undefined;
        state.status = "loading";
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        if (state.userId !== action.meta.arg) return;
        state.status = "succeeded";
        state.usersData = action.payload;
        state.error = undefined;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        if (action.payload === "Request aborted") {
          state.status = "idle";
          return;
        }
        state.status = "failed";
        state.error = action.payload ?? action.error.message ?? "Unknown error";
      });
  },
});

export default userDetailsSlice.reducer;
export const { openUserModal, closeUserModal } = userDetailsSlice.actions;
