import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Comment } from "../../../types/models";

interface CommentsState {
  commets: Comment[];
}

const initialState: CommentsState = {
  commets: [],
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    setCommets(state, action: PayloadAction<Comment[]>) {
      state.commets = action.payload;
    },
    addComments(state, action: PayloadAction<Comment>) {
      state.commets.push(action.payload);
    },
    deleteComment(state, action: PayloadAction<number>) {
      state.commets = state.commets.filter((c) => c.id !== action.payload);
    },
  },
});

export const { setCommets, addComments, deleteComment } = commentsSlice.actions;

export default commentsSlice.reducer;
