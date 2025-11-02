import express from "express";
import {
  createQualification,
  getAllQualifications,
  getQualificationById,
  updateQualification,
  deleteQualification,
  deleteAllQualifications
} from "../controllers/qualificationController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createQualification);
router.get("/", verifyToken, getAllQualifications);
router.get("/:id", verifyToken, getQualificationById);
router.put("/:id", verifyToken, updateQualification);
router.delete("/:id", verifyToken, deleteQualification);
router.delete("/", verifyToken, deleteAllQualifications);

export default router;
