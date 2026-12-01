import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";
import { useLanguage } from "../Context/LanguageContext";

const DeleteModal = ({ open, onClose, customMessage, onConfirmDelete, itemID }) => {
  const { language } = useLanguage();

  const handleConfirm = async () => {
    if (onConfirmDelete && itemID !== undefined) {
      await onConfirmDelete(itemID);
    }
    if (onClose) onClose();
  };

  return (
    <Dialog open={Boolean(open)} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>
        {language === "uz" ? "O‘chirishni tasdiqlang" : "Confirm Deletion"}
      </DialogTitle>
      <DialogContent>
        <DialogContentText>
          {customMessage ||
            (language === "uz"
              ? "Haqiqatan ham ushbu yozuvni o‘chirmoqchimisiz?"
              : "Are you sure you want to delete this item?")}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          {language === "uz" ? "Bekor qilish" : "Cancel"}
        </Button>
        <Button onClick={handleConfirm} color="error" variant="contained">
          {language === "uz" ? "O‘chirish" : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteModal;
