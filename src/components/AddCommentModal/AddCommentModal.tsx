import { useState } from "react";
import { Modal, Paper, TextField, Button, Typography, Box, Divider } from "@mui/material";
import CommentIcon from "@mui/icons-material/Comment";
import AddIcon from "@mui/icons-material/Add";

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

  const modalStyle = {
    position: "absolute" as "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: { xs: "90%", sm: 500 },
    bgcolor: "background.paper",
    borderRadius: 3,
    boxShadow: 24,
    p: 4,
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Paper sx={modalStyle}>
        <Box display="flex" alignItems="center" gap={1} mb={3}>
          <CommentIcon color="primary" sx={{ fontSize: 28 }} />
          <Typography variant="h5" fontWeight={600}>
            Add Comment
          </Typography>
        </Box>
        <Divider sx={{ mb: 3 }} />
        <TextField
          label="Comment"
          fullWidth
          multiline
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your comment here..."
          sx={{ mb: 3 }}
        />
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Button variant="outlined" onClick={onClose} sx={{ borderRadius: 2 }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleAdd}
            startIcon={<AddIcon />}
            disabled={!text.trim()}
            sx={{ borderRadius: 2 }}
          >
            Add Comment
          </Button>
        </Box>
      </Paper>
    </Modal>
  );
};
