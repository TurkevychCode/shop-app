import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { useState, useEffect } from "react";

import type { Product } from "../../types/models";

const modalStyle = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: 2,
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
      <Box sx={modalStyle}>
        <Typography variant="h6" mb={2}>
          Edit Product
        </Typography>
        <TextField
          label="Name"
          fullWidth
          margin="normal"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="Count"
          type="number"
          fullWidth
          margin="normal"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
        <TextField
          label="Image URL"
          fullWidth
          margin="normal"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <TextField
          label="Width"
          type="number"
          fullWidth
          margin="normal"
          value={size.width}
          onChange={(e) => setSize({ ...size, width: Number(e.target.value) })}
        />
        <TextField
          label="Height"
          type="number"
          fullWidth
          margin="normal"
          value={size.height}
          onChange={(e) => setSize({ ...size, height: Number(e.target.value) })}
        />
        <TextField
          label="Weight"
          fullWidth
          margin="normal"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <Button variant="contained" onClick={handleSave} sx={{ mt: 2, mr: 1 }}>
          Save
        </Button>
        <Button variant="outlined" onClick={onClose} sx={{ mt: 2 }}>
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};
