import axios from "axios";
import type { Product } from "../types/models";

const BASE_URL = "http://localhost:5001";

export const getProducts = async (): Promise<Product[]> => {
  const res = await axios.get<Product[]>(`${BASE_URL}/products`);
  return res.data;
};

export const postProduct = async (
  product: Omit<Product, "id">
): Promise<Product> => {
  const res = await axios.post<Product>(`${BASE_URL}/products`, product);
  return res.data;
};

export const updateProduct = async (product: Product): Promise<Product> => {
  const res = await axios.put<Product>(
    `${BASE_URL}/products/${product.id}`,
    product
  );
  return res.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/products/${id}`);
};
