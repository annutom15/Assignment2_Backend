import express from "express";
import { getAllProjects, getProjectById, createProject, updateProject, deleteProject } from "../controllers/projectController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

   // 🧠 your bodyguard

const router = express.Router();
// 🧩 PROTECTED ROUTES — only logged-in users can access these
router.get("/", verifyToken, getAllProjects);           // get all projects
router.get("/:id", verifyToken, getProjectById);        // get one project
router.post("/", verifyToken, createProject);           // add new project
router.put("/:id", verifyToken, updateProject);         // update by id
router.delete("/:id", verifyToken, deleteProject);      // delete by id

export default router;
