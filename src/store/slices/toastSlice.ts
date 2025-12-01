// src/store/slices/toastSlice.ts

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ToastState } from "../../types/models";

const initialState: ToastState = {
  message: "",
  type: "info",
  show: false,
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (
      state,
      action: PayloadAction<{
        message: string;
        type: "success" | "error" | "info";
      }>
    ) => {
      state.message = action.payload.message;
      state.type = action.payload.type;
      state.show = true;
    },
    hideToast: (state) => {
      state.show = false;
    },
  },
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
