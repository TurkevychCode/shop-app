import axios from "axios";

import type { Comment } from "../types/models";

const BASE_URL = "http://localhost:5001";

export const getComments = async (): Promise<Comment[]> => {
  const res = await axios.get<Comment[]>(`${BASE_URL}/comments`);
  return res.data;
};

export const addComment = async (comment: Comment): Promise<Comment> => {
  const res = await axios.post<Comment>(`${BASE_URL}/comments`, comment);
  return res.data;
};
export const deleteComment = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/comments/${id}`);
};
