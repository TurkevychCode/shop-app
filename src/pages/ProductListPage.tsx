import { useEffect, useState } from "react";
import { Box, Button, MenuItem, Select, Typography } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../store/store";

import {
  fetchProducts,
  deleteProduct,
  addNewProduct,
} from "../store/slices/products/productsThunks";

import { AddProductModal } from "../components/AddProductModal/AddProductModal";
import { ProductDetailsPage } from "./ProductDetailsPage";

import type { Product } from "../types/models";
import { deleteCommentsByProductId } from "../store/slices/comments/commentsThunks";

const ProductListPage = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector(
    (state) => state.products
  );

  const [open, setOpen] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<"name" | "count">("name");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    dispatch(deleteProduct(id));
    dispatch(deleteCommentsByProductId(id));
  };

  const sortedProducts = [...products].sort((a, b) =>
    sortBy === "name" ? a.name.localeCompare(b.name) : b.count - a.count
  );

  return (
    <Box p={2}>
      {selectedProduct ? (
        <ProductDetailsPage
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      ) : (
        <>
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
            {loading && <Typography>Завантаження...</Typography>}
            {error && <Typography color="error">{error}</Typography>}
            {!loading && !error && (
              <>
                {sortedProducts.length > 0 ? (
                  sortedProducts.map((p) => (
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
                          handleDelete(p.id);
                        }}
                      >
                        Delete
                      </Button>
                    </Box>
                  ))
                ) : (
                  <Typography>No products</Typography>
                )}
              </>
            )}
          </Box>
          <AddProductModal
            open={open}
            onClose={() => setOpen(false)}
            onAdd={(product) => {
              dispatch(addNewProduct(product));
            }}
          />
        </>
      )}
    </Box>
  );
};

export default ProductListPage;
