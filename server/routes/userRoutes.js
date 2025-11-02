import express from "express";
import {
  getUsers,
  addUser,
  deleteAllUsers,
  getUserById,
  updateUser,
  deleteUserById
} from "../controllers/userController.js";
import { registerUser, loginUser } from "../controllers/userController.js";

const router = express.Router();

// 🧩 BASIC CRUD ROUTES (no token required yet)
router.get("/", getUsers);              // get all users
router.get("/:id", getUserById);        // get one user
router.post("/", addUser);              // add new user
router.put("/:id", updateUser);         // update user by id
router.delete("/:id", deleteUserById);  // delete user by id
router.delete("/", deleteAllUsers);     // delete all users
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
