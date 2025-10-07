import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { useState } from "react";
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
      <Box sx={modalStyle}>
        <Typography variant="h6" mb={2}>
          Add New Product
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
        <Button
          variant="contained"
          onClick={handleAddProduct}
          sx={{ mt: 2, mr: 1 }}
        >
          Add
        </Button>
        <Button variant="outlined" onClick={onClose} sx={{ mt: 2 }}>
          Cancel
        </Button>
      </Box>
    </Modal>
  );
};
