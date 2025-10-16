import { useEffect, useState } from "react";

import { Box, Typography, Button } from "@mui/material";

import { useAppDispatch, useAppSelector } from "../store/store";

import { updateProduct } from "../store/slices/products/productsThunks";
import {
  addCommentToProduct,
  deleteCommentById,
  fetchCommentsByProduct,
} from "../store/slices/comments/commentsThunks";

import { EditProductModal } from "../components/EditProductModal/EditProductModal";

import type { Product } from "../types/models";
import { AddCommentModal } from "../components/AddCommentModal/AddCommentModal";

interface ProductDetailsPageProps {
  product: Product;
  onBack: () => void;
}

export const ProductDetailsPage = ({
  product,
  onBack,
}: ProductDetailsPageProps) => {
  const dispatch = useAppDispatch();
  const { commets, loading, error } = useAppSelector((state) => state.comments);

  const [editOpen, setEditOpen] = useState(false);
  const [addCommentOpen, setAddCommentOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(product);

  useEffect(() => {
    dispatch(fetchCommentsByProduct(currentProduct.id));
  }, [dispatch, currentProduct.id]);

  const handleSave = async (updatedProduct: Product) => {
    try {
      const saved = await dispatch(updateProduct(updatedProduct)).unwrap();
      setCurrentProduct(saved);
    } catch (err) {
      console.error("Не вдалося зберегти продукт", err);
    }
  };
  const handleAddComment = (description: string) => {
    dispatch(
      addCommentToProduct({ productId: currentProduct.id, description })
    );
  };
  const handleDeleteComment = (id: number) => {
    dispatch(deleteCommentById(id));
  };
  return (
    <Box>
      <Button variant="outlined" onClick={onBack} sx={{ mb: 2 }}>
        Back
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

      <Button variant="contained" onClick={() => setEditOpen(true)}>
        Edit Product
      </Button>
      <br />

      <EditProductModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        product={currentProduct}
        onSave={handleSave}
      />

      <Button
        variant="outlined"
        sx={{ mt: 2 }}
        onClick={() => setAddCommentOpen(true)}
      >
        Add Comment
      </Button>
      <AddCommentModal
        open={addCommentOpen}
        onClose={() => setAddCommentOpen(false)}
        onAdd={handleAddComment}
      />

      <Box mt={4}>
        <Typography variant="h6" mb={1}>
          Comments:
        </Typography>

        {!loading && !error && (
          <>
            {commets.length > 0 ? (
              commets.map((c) => (
                <Box
                  key={c.id}
                  p={1}
                  mb={1}
                  border="1px solid #ccc"
                  borderRadius={1}
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Box>
                    <Typography>{c.description}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {c.date}
                    </Typography>
                  </Box>
                  <Button
                    color="error"
                    onClick={() => handleDeleteComment(c.id)}
                  >
                    Delete
                  </Button>
                </Box>
              ))
            ) : (
              <Typography>No comments yet.</Typography>
            )}
          </>
        )}
      </Box>
    </Box>
  );
};
