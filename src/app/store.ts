import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "../features/users/usersSlice";
import usersTableReducer from "../features/users/usersTableSlice";
import userDetailsReducer from "../features/users/userDetailsSlice";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    usersTable: usersTableReducer,
    userDetails: userDetailsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
