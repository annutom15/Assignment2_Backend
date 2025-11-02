import express from "express";
import {
  createContact,
  getAllContacts,
  getContactById,
  updateContact,
  deleteContact,
  deleteAllContacts
} from "../controllers/contactController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createContact);
router.get("/", verifyToken, getAllContacts);
router.get("/:id", verifyToken, getContactById);
router.put("/:id", verifyToken, updateContact);
router.delete("/:id", verifyToken, deleteContact);
router.delete("/", verifyToken, deleteAllContacts);

export default router;
