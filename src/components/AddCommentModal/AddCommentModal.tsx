import { useState } from "react";
import { Modal, Box, TextField, Button } from "@mui/material";

interface AddCommentModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (description: string) => void;
}

export const AddCommentModal = ({
  open,
  onClose,
  onAdd,
}: AddCommentModalProps) => {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      onAdd(text);
      setText("");
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          p: 2,
          bgcolor: "background.paper",
          margin: "100px auto",
          width: 400,
          borderRadius: 2,
        }}
      >
        <TextField
          label="Comment"
          fullWidth
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Box mt={2} display="flex" justifyContent="flex-end" gap={1}>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleAdd}>
            Add
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
