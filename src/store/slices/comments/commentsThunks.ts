import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Comment } from "../../../types/models";

const BASE_URL = "http://localhost:5001";

export const fetchCommentsByProduct = createAsyncThunk<Comment[], number>(
  "comments/fetchCommentsByProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await axios.get<Comment[]>(`${BASE_URL}/comments`, {
        params: { productId },
      });
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to fetch comments");
    }
  }
);

export const addCommentToProduct = createAsyncThunk<
  Comment,
  { productId: number; description: string }
>(
  "comments/addCommentToProduct",
  async ({ productId, description }, { rejectWithValue }) => {
    try {
      const res = await axios.post<Comment>(`${BASE_URL}/comments`, {
        productId,
        description,
        date: new Date().toLocaleString(),
      });
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to add comment");
    }
  }
);

export const deleteCommentById = createAsyncThunk<number, number>(
  "comments/deleteExistingComment",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${BASE_URL}/comments/${id}`);
      return id;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete comment");
    }
  }
);

export const deleteCommentsByProductId = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>(
  "comments/deleteCommentsByProductId",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await axios.get<Comment[]>(`${BASE_URL}/comments`, {
        params: { productId },
      });
      const comments = res.data;

      await Promise.all(
        comments.map((c) => axios.delete(`${BASE_URL}/comments/${c.id}`))
      );

      return productId;
    } catch (err: any) {
      return rejectWithValue(err.message || "Failed to delete comments");
    }
  }
);
