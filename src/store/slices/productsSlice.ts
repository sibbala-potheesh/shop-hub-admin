// src/store/slices/productsSlice.ts

import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ProductsState, Product } from "../../types/models";
import { generateProducts } from "../../data/dummyData";

const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null,
  currentProduct: null,
};

// Async Thunks
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return generateProducts();
});

export const createProduct = createAsyncThunk(
  "products/create",
  async (product: Omit<Product, "id">) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { ...product, id: `PROD-${Date.now()}` } as Product;
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async (product: Product) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return product;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return id;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setCurrentProduct: (state, action: PayloadAction<Product | null>) => {
      state.currentProduct = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch products";
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex(
          (p) => p.id === action.payload.id
        );
        if (index !== -1) {
          state.products[index] = action.payload;
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p.id !== action.payload);
      });
  },
});

export const { setCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
