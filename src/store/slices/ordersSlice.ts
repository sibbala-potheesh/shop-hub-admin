// src/store/slices/ordersSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { OrdersState, Order, OrderStatus } from "../../types/models";
import { generateOrders } from "../../data/dummyData";

const initialState: OrdersState = {
  orders: [],
  loading: false,
  error: null,
  currentOrder: null,
};

// Async Thunks
export const fetchOrders = createAsyncThunk("orders/fetch", async () => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 500));
  return generateOrders();
});

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, status }: { id: string; status: OrderStatus }) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { id, status };
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setCurrentOrder: (state, action: PayloadAction<Order | null>) => {
      state.currentOrder = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch orders";
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const order = state.orders.find((o) => o.id === action.payload.id);
        if (order) {
          order.status = action.payload.status;
        }
        if (state.currentOrder?.id === action.payload.id) {
          state.currentOrder.status = action.payload.status;
        }
      });
  },
});

export const { setCurrentOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
