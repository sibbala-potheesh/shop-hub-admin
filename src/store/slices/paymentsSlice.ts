// src/store/slices/paymentsSlice.ts

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { PaymentsState } from "../../types/models";
import { generatePayments } from "../../data/dummyData";
import { RootState } from "../index";

const initialState: PaymentsState = {
  payments: [],
  loading: false,
  error: null,
};

// Async Thunks
export const fetchPayments = createAsyncThunk(
  "payments/fetch",
  async (_, { getState }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const state = getState() as RootState;
    return generatePayments(state.orders.orders);
  }
);

const paymentsSlice = createSlice({
  name: "payments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPayments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPayments.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload;
      })
      .addCase(fetchPayments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch payments";
      });
  },
});

export default paymentsSlice.reducer;
