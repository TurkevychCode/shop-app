import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/store";
import { Box, Button, MenuItem, Select, Typography } from "@mui/material";

import { deleteProduct, getProducts, postProduct } from "../api/productsApi";
import {
  addProduct,
  deleteProducts,
  setProducts,
} from "../store/slices/products/productsSlice";

import { AddProductModal } from "../components/AddProductModal/AddProductModal";
import { ProductDetailsPage } from "./ProductDetailsPage";

import type { Product } from "../types/models";

const ProductListPage = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.products);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<"name" | "count">("name");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        dispatch(setProducts(data));
      } catch (err) {
        setError("Не вдалося завантажити продукти");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [dispatch]);

  if (loading) return <Box>Завантаження...</Box>;
  if (error) return <Box>{error}</Box>;

  if (selectedProduct) {
    return (
      <ProductDetailsPage
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  const handleDeleteProduct = async (id: number) => {
    await deleteProduct(id);
    dispatch(deleteProducts(id));
  };

  const sortedProducts = [...products].sort((a, b) =>
    sortBy === "name" ? a.name.localeCompare(b.name) : b.count - a.count
  );

  return (
    <Box p={2}>
      <Typography>Product list</Typography>
      <Box mb={2} display="flex" alignItems="center" gap={2}>
        <Typography>Sort by:</Typography>
        <Select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "name" | "count")}
          size="small"
        >
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="count">Count</MenuItem>
        </Select>
      </Box>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        Add Product
      </Button>

      <Box m={2}>
        {sortedProducts.map((p) => (
          <Box
            key={p.id}
            display="flex"
            justifyContent="space-between"
            mb={1}
            p={1}
            border="1px solid gray"
            borderRadius={1}
            onClick={() => setSelectedProduct(p)}
          >
            <Typography>
              {p.name} {p.count}
            </Typography>
            <Button
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteProduct(p.id);
              }}
            >
              Delete
            </Button>
          </Box>
        ))}
      </Box>
      <AddProductModal
        open={open}
        onClose={() => setOpen(false)}
        onAdd={async (productWithoutId) => {
          try {
            const savedProduct = await postProduct(productWithoutId);
            dispatch(addProduct(savedProduct));
          } catch (err) {
            console.error("Не вдалося додати продукт", err);
          }
        }}
      />
    </Box>
  );
};

export default ProductListPage;
