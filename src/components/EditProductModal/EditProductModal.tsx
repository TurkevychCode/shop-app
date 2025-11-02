import { Box, Button, Modal, TextField, Typography, Paper, Divider } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import { useState, useEffect } from "react";

import type { Product } from "../../types/models";

const modalStyle = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "90%", sm: 500 },
  maxHeight: "90vh",
  overflow: "auto",
  bgcolor: "background.paper",
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
};

interface EditProductModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (product: Product) => void;
  product: Product;
}

export const EditProductModal = ({
  open,
  onClose,
  onSave,
  product,
}: EditProductModalProps) => {
  const [name, setName] = useState(product.name);
  const [count, setCount] = useState(product.count);
  const [imageUrl, setImageUrl] = useState(product.imageUrl);
  const [size, setSize] = useState({
    width: product.size.width,
    height: product.size.height,
  });
  const [weight, setWeight] = useState(product.weight);

  useEffect(() => {
    setName(product.name);
    setCount(product.count);
    setImageUrl(product.imageUrl);
    setSize({ width: product.size.width, height: product.size.height });
    setWeight(product.weight);
  }, [product]);

  const handleSave = () => {
    if (
      !name.trim() ||
      !count ||
      !imageUrl.trim() ||
      !size.width ||
      !size.height ||
      !weight.trim()
    ) {
      alert("Заповніть всі поля.");
      return;
    }

    const updatedProduct: Product = {
      ...product,
      name: name.trim(),
      count,
      imageUrl: imageUrl.trim(),
      size: { width: size.width, height: size.height },
      weight: weight.trim(),
    };

    onSave(updatedProduct);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Paper sx={modalStyle}>
        <Box display="flex" alignItems="center" gap={1} mb={3}>
          <EditIcon color="primary" sx={{ fontSize: 28 }} />
          <Typography variant="h5" fontWeight={600}>
            Edit Product
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />
        <Box component="form" noValidate>
          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            label="Count"
            type="number"
            fullWidth
            margin="normal"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            required
            inputProps={{ min: 0 }}
          />
          <TextField
            label="Image URL"
            fullWidth
            margin="normal"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            required
            placeholder="https://example.com/image.jpg"
          />
          <Box display="flex" gap={2} mt={2}>
            <TextField
              label="Width"
              type="number"
              fullWidth
              value={size.width}
              onChange={(e) => setSize({ ...size, width: Number(e.target.value) })}
              required
              inputProps={{ min: 0 }}
            />
            <TextField
              label="Height"
              type="number"
              fullWidth
              value={size.height}
              onChange={(e) => setSize({ ...size, height: Number(e.target.value) })}
              required
              inputProps={{ min: 0 }}
            />
          </Box>
          <TextField
            label="Weight"
            fullWidth
            margin="normal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
            placeholder="e.g., 500g"
          />
          <Box display="flex" justifyContent="flex-end" gap={2} mt={4}>
            <Button variant="outlined" onClick={onClose} sx={{ borderRadius: 2 }}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSave}
              startIcon={<SaveIcon />}
              sx={{ borderRadius: 2 }}
            >
              Save Changes
            </Button>
          </Box>
        </Box>
      </Paper>
    </Modal>
  );
};
