import { Box, Button, Modal, TextField, Typography, Paper, Divider } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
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

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (product: Omit<Product, "id">) => void;
}

export const AddProductModal = ({
  open,
  onClose,
  onAdd,
}: AddProductModalProps) => {
  const [name, setName] = useState("");
  const [count, setCount] = useState<number | "">("");
  const [imageUrl, setImageUrl] = useState("");
  const [size, setSize] = useState<{ width: number | ""; height: number | "" }>(
    { width: "", height: "" }
  );
  const [weight, setWeight] = useState("");

  const handleAddProduct = () => {
    if (
      !name.trim() ||
      !count ||
      !imageUrl.trim() ||
      !size.width ||
      !size.height ||
      !weight.trim()
    ) {
      alert("Переконайтеся що всі поля заповнені.");
      return;
    }

    const productToAdd: Omit<Product, "id"> = {
      name: name.trim(),
      count: Number(count),
      imageUrl: imageUrl.trim(),
      size: { width: Number(size.width), height: Number(size.height) },
      weight: weight.trim(),
    };

    onAdd(productToAdd);

    setName("");
    setCount("");
    setImageUrl("");
    setSize({ width: "", height: "" });
    setWeight("");

    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Paper sx={modalStyle}>
        <Box display="flex" alignItems="center" gap={1} mb={3}>
          <AddIcon color="primary" sx={{ fontSize: 28 }} />
          <Typography variant="h5" fontWeight={600}>
            Add New Product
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
              onClick={handleAddProduct}
              startIcon={<AddIcon />}
              sx={{ borderRadius: 2 }}
            >
              Add Product
            </Button>
          </Box>
        </Box>
      </Paper>
    </Modal>
  );
};
