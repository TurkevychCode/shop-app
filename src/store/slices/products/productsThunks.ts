import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Product } from "../../../types/models";

const BASE_URL = "http://localhost:5001";

export const fetchProducts = createAsyncThunk<Product[]>(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get<Product[]>(`${BASE_URL}/products`);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to fetch products");
    }
  }
);

export const addNewProduct = createAsyncThunk<Product, Omit<Product, "id">>(
  "products/addNewProduct",
  async (product, { rejectWithValue }) => {
    try {
      const res = await axios.post<Product>(`${BASE_URL}/products`, product);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to add product");
    }
  }
);

export const updateProduct = createAsyncThunk<Product, Product>(
  "products/updateExistingProduct",
  async (product, { rejectWithValue }) => {
    try {
      const res = await axios.put<Product>(
        `${BASE_URL}/products/${product.id}`,
        product
      );
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to update product");
    }
  }
);

export const deleteProduct = createAsyncThunk<number, number>(
  "products/deleteExistingProduct",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${BASE_URL}/products/${id}`);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete product");
    }
  }
);
