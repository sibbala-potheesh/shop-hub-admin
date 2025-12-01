// src/store/slices/usersSlice.ts

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { UsersState } from "../../types/models";
import { generateUsers } from "../../data/dummyData";

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
};

// Async Thunks
export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return generateUsers();
});

export const updateUserRoles = createAsyncThunk(
  "users/updateRoles",
  async ({ id, roles }: { id: string; roles: string[] }) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { id, roles };
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch users";
      })
      .addCase(updateUserRoles.fulfilled, (state, action) => {
        const user = state.users.find((u) => u.id === action.payload.id);
        if (user) {
          user.roles = action.payload.roles;
        }
      });
  },
});

export default usersSlice.reducer;
