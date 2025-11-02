import { useEffect, useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  Select,
  Typography,
  Card,
  CardContent,
  CardActions,
  Container,
  Paper,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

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
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        {selectedProduct ? (
          <ProductDetailsPage
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        ) : (
          <Box>
            <Paper
              elevation={3}
              sx={{
                p: 4,
                borderRadius: 3,
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
              }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={4}
                flexWrap="wrap"
                gap={2}
              >
                <Box display="flex" alignItems="center" gap={2}>
                  <ShoppingBagIcon sx={{ fontSize: 40, color: "primary.main" }} />
                  <Typography variant="h4" fontWeight={700} color="primary.main">
                    Product Catalog
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => setOpen(true)}
                  sx={{ borderRadius: 2, px: 3 }}
                >
                  Add Product
                </Button>
              </Box>

              <Box
                display="flex"
                alignItems="center"
                gap={2}
                mb={3}
                flexWrap="wrap"
              >
                <Typography variant="body1" fontWeight={500} color="text.secondary">
                  Sort by:
                </Typography>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "name" | "count")}
                  size="small"
                  sx={{ minWidth: 150, borderRadius: 2 }}
                >
                  <MenuItem value="name">Name</MenuItem>
                  <MenuItem value="count">Count</MenuItem>
                </Select>
                <Chip
                  label={`${sortedProducts.length} products`}
                  color="primary"
                  variant="outlined"
                />
              </Box>

              {loading && (
                <Box display="flex" justifyContent="center" py={8}>
                  <CircularProgress size={60} />
                </Box>
              )}

              {error && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}

              {!loading && !error && (
                <>
                  {sortedProducts.length > 0 ? (
                    <Box
                      display="grid"
                      gridTemplateColumns={{
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                      }}
                      gap={3}
                    >
                      {sortedProducts.map((p) => (
                        <Card
                          key={p.id}
                          sx={{
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            "&:hover": {
                              transform: "translateY(-8px)",
                              boxShadow: 6,
                            },
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                          }}
                          onClick={() => setSelectedProduct(p)}
                        >
                          <Box
                            sx={{
                              height: 200,
                              background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              overflow: "hidden",
                            }}
                          >
                            {p.imageUrl ? (
                              <Box
                                component="img"
                                src={p.imageUrl}
                                alt={p.name}
                                sx={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                }}
                              />
                            ) : (
                              <ShoppingBagIcon
                                sx={{ fontSize: 80, color: "white", opacity: 0.3 }}
                              />
                            )}
                          </Box>
                          <CardContent sx={{ flexGrow: 1 }}>
                            <Typography
                              variant="h6"
                              fontWeight={600}
                              gutterBottom
                              noWrap
                            >
                              {p.name}
                            </Typography>
                            <Box display="flex" alignItems="center" gap={1} mt={1}>
                              <Chip
                                label={`Stock: ${p.count}`}
                                color={p.count > 0 ? "success" : "error"}
                                size="small"
                                variant="outlined"
                              />
                            </Box>
                          </CardContent>
                          <CardActions sx={{ p: 2, pt: 0 }}>
                            <IconButton
                              color="error"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(p.id);
                              }}
                              sx={{
                                "&:hover": {
                                  backgroundColor: "error.light",
                                  color: "white",
                                },
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ ml: "auto" }}
                            >
                              Click to view details
                            </Typography>
                          </CardActions>
                        </Card>
                      ))}
                    </Box>
                  ) : (
                    <Box
                      textAlign="center"
                      py={8}
                      sx={{
                        border: "2px dashed",
                        borderColor: "divider",
                        borderRadius: 3,
                      }}
                    >
                      <ShoppingBagIcon
                        sx={{ fontSize: 80, color: "text.disabled", mb: 2 }}
                      />
                      <Typography variant="h6" color="text.secondary" gutterBottom>
                        No products found
                      </Typography>
                      <Typography variant="body2" color="text.secondary" mb={3}>
                        Start by adding your first product
                      </Typography>
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => setOpen(true)}
                      >
                        Add Product
                      </Button>
                    </Box>
                  )}
                </>
              )}
            </Paper>
          </Box>
        )}
        <AddProductModal
          open={open}
          onClose={() => setOpen(false)}
          onAdd={(product) => {
            dispatch(addNewProduct(product));
          }}
        />
      </Container>
    </Box>
  );
};

export default ProductListPage;
