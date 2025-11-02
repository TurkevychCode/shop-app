import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Button,
  Paper,
  Container,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Divider,
  CircularProgress,
  Alert,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import CommentIcon from "@mui/icons-material/Comment";
import DeleteIcon from "@mui/icons-material/Delete";
import InventoryIcon from "@mui/icons-material/Inventory";
import ScaleIcon from "@mui/icons-material/Scale";
import AspectRatioIcon from "@mui/icons-material/AspectRatio";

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
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={onBack}
            sx={{ mb: 3, borderRadius: 2 }}
          >
            Back to Products
          </Button>

          <Grid container spacing={4}>
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  width: "100%",
                  aspectRatio: "1",
                  borderRadius: 3,
                  overflow: "hidden",
                  boxShadow: 4,
                  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                }}
              >
                {currentProduct.imageUrl ? (
                  <Box
                    component="img"
                    src={currentProduct.imageUrl}
                    alt={currentProduct.name}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    height="100%"
                  >
                    <InventoryIcon sx={{ fontSize: 120, color: "white", opacity: 0.5 }} />
                  </Box>
                )}
              </Box>
            </Grid>

            <Grid item xs={12} md={7}>
              <Typography variant="h3" fontWeight={700} gutterBottom>
                {currentProduct.name}
              </Typography>

              <Box display="flex" gap={2} flexWrap="wrap" mb={3}>
                <Chip
                  icon={<InventoryIcon />}
                  label={`Stock: ${currentProduct.count}`}
                  color={currentProduct.count > 0 ? "success" : "error"}
                  variant="outlined"
                  sx={{ fontSize: "0.95rem", py: 2.5 }}
                />
              </Box>

              <Card variant="outlined" sx={{ mb: 3, borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom fontWeight={600}>
                    Product Details
                  </Typography>
                  <Divider sx={{ my: 2 }} />
                  <Box display="flex" alignItems="center" gap={2} mb={2}>
                    <AspectRatioIcon color="primary" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Dimensions
                      </Typography>
                      <Typography variant="body1" fontWeight={500}>
                        {currentProduct.size.width} × {currentProduct.size.height}
                      </Typography>
                    </Box>
                  </Box>
                  <Box display="flex" alignItems="center" gap={2}>
                    <ScaleIcon color="primary" />
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Weight
                      </Typography>
                      <Typography variant="body1" fontWeight={500}>
                        {currentProduct.weight}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              <Box display="flex" gap={2} flexWrap="wrap">
                <Button
                  variant="contained"
                  startIcon={<EditIcon />}
                  onClick={() => setEditOpen(true)}
                  sx={{ borderRadius: 2 }}
                >
                  Edit Product
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<CommentIcon />}
                  onClick={() => setAddCommentOpen(true)}
                  sx={{ borderRadius: 2 }}
                >
                  Add Comment
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 4 }} />

          <Box>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <CommentIcon color="primary" />
              <Typography variant="h5" fontWeight={600}>
                Comments
              </Typography>
              <Chip
                label={commets.length}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>

            {loading && (
              <Box display="flex" justifyContent="center" py={4}>
                <CircularProgress />
              </Box>
            )}

            {error && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            {!loading && !error && (
              <>
                {commets.length > 0 ? (
                  <Box display="flex" flexDirection="column" gap={2}>
                    {commets.map((c) => (
                      <Card
                        key={c.id}
                        variant="outlined"
                        sx={{
                          borderRadius: 2,
                          transition: "all 0.2s ease",
                          "&:hover": {
                            boxShadow: 2,
                          },
                        }}
                      >
                        <CardContent>
                          <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="flex-start"
                          >
                            <Box flex={1}>
                              <Typography variant="body1" paragraph>
                                {c.description}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {c.date}
                              </Typography>
                            </Box>
                            <IconButton
                              color="error"
                              onClick={() => handleDeleteComment(c.id)}
                              sx={{
                                ml: 2,
                                "&:hover": {
                                  backgroundColor: "error.light",
                                  color: "white",
                                },
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                ) : (
                  <Box
                    textAlign="center"
                    py={6}
                    sx={{
                      border: "2px dashed",
                      borderColor: "divider",
                      borderRadius: 3,
                    }}
                  >
                    <CommentIcon
                      sx={{ fontSize: 60, color: "text.disabled", mb: 2 }}
                    />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No comments yet
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Be the first to add a comment
                    </Typography>
                    <Button
                      variant="outlined"
                      startIcon={<CommentIcon />}
                      onClick={() => setAddCommentOpen(true)}
                      sx={{ borderRadius: 2 }}
                    >
                      Add Comment
                    </Button>
                  </Box>
                )}
              </>
            )}
          </Box>
        </Paper>
      </Container>

      <EditProductModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        product={currentProduct}
        onSave={handleSave}
      />

      <AddCommentModal
        open={addCommentOpen}
        onClose={() => setAddCommentOpen(false)}
        onAdd={handleAddComment}
      />
    </Box>
  );
};
