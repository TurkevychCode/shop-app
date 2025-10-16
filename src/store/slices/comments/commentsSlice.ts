import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Comment } from "../../../types/models";
import {
  fetchCommentsByProduct,
  addCommentToProduct,
  deleteCommentById,
  deleteCommentsByProductId,
} from "./commentsThunks";

interface CommentsState {
  commets: Comment[];
  loading: boolean;
  error: string | null;
}

const initialState: CommentsState = {
  commets: [],
  loading: false,
  error: null,
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(
        fetchCommentsByProduct.fulfilled,
        (state, action: PayloadAction<Comment[]>) => {
          state.commets = action.payload;
          state.loading = false;
          state.error = null;
        }
      )
      .addCase(
        addCommentToProduct.fulfilled,
        (state, action: PayloadAction<Comment>) => {
          state.commets.push(action.payload);
        }
      )
      .addCase(
        deleteCommentById.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.commets = state.commets.filter((c) => c.id !== action.payload);
        }
      )
      .addCase(
        deleteCommentsByProductId.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.commets = state.commets.filter(
            (c) => c.productId !== action.payload
          );
        }
      );
  },
});

export default commentsSlice.reducer;
