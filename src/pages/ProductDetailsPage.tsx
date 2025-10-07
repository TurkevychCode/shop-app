import { Box, Typography, Button } from "@mui/material";
import { useEffect, useMemo, useState } from "react";

import { useAppDispatch, useAppSelector } from "../store/store";

import { updateProduct } from "../api/productsApi";
import { getComments } from "../api/commentsApi";

import { setCommets } from "../store/slices/comments/commentsSlice";
import { updateProducts } from "../store/slices/products/productsSlice";

import { EditProductModal } from "../components/EditProductModal/EditProductModal";

import type { Product } from "../types/models";

interface ProductDetailsPageProps {
  product: Product;
  onBack: () => void;
}

export const ProductDetailsPage = ({
  product,
  onBack,
}: ProductDetailsPageProps) => {
  const dispatch = useAppDispatch();

  const [editOpen, setEditOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(product);
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments();
        dispatch(setCommets(data));
      } catch (err) {
        console.error("Не вдалося завантажити коментарі", err);
      }
    };
    fetchComments();
  }, [dispatch]);

  const comments = useAppSelector((state) => state.comments.commets);

  const filteredComments = useMemo(
    () => comments.filter((c) => c.productId === Number(currentProduct.id)),
    [comments, currentProduct.id]
  );

  const handleSave = async (updatedProduct: Product) => {
    try {
      const saved = await updateProduct(updatedProduct);
      dispatch(updateProducts(saved));
      setCurrentProduct(saved);
    } catch (err) {
      console.error("Не вдалося зберегти продукт", err);
    }
  };
  return (
    <Box p={2}>
      <Button variant="outlined" onClick={onBack} sx={{ mb: 2 }}>
        Назад
      </Button>
      <Typography variant="h4" mb={2}>
        {currentProduct.name}
      </Typography>
      <img
        src={currentProduct.imageUrl}
        alt={currentProduct.name}
        width={200}
      />
      <Typography>Count: {currentProduct.count}</Typography>
      <Typography>
        Size: {currentProduct.size.width} x {currentProduct.size.height}
      </Typography>
      <Typography>Weight: {currentProduct.weight}</Typography>

      <EditProductModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        product={currentProduct}
        onSave={handleSave}
      />

      <Button variant="contained" onClick={() => setEditOpen(true)}>
        Edit Product
      </Button>
      <Box mt={4}>
        <Typography variant="h6" mb={1}>
          Comments:
        </Typography>

        {filteredComments.length > 0 ? (
          filteredComments.map((c) => (
            <Box
              key={c.id}
              p={1}
              mb={1}
              border="1px solid #ccc"
              borderRadius={1}
            >
              <Typography>{c.description}</Typography>
              <Typography variant="caption" color="text.secondary">
                {c.date}
              </Typography>
            </Box>
          ))
        ) : (
          <Typography>No comments yet.</Typography>
        )}
      </Box>
    </Box>
  );
};
