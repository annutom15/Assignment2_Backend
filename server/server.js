// 🌟 Step 1 — Import required packages
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// 🌟 Step 2 — Import route files
import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import qualificationRoutes from "./routes/qualificationRoutes.js";
import userRoutes from "./routes/userRoutes.js";

// 🌟 Step 3 — Load environment variables
dotenv.config();

// 🌟 Step 4 — Create Express app
const app = express();

// 🌟 Step 5 — Middleware setup
app.use(cors());
app.use(express.json());

// 🌟 Step 6 — Use route files
// 🧩 Each path goes to its own route file
app.use("/api/projects", projectRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes); // 💥 This connects user routes (register/login)

// 🌟 Step 7 — Default route (for fun, test in browser)
app.get("/", (req, res) => {
  res.send("🌸 Welcome Annu! Your backend server is running perfectly 💪");
});

// 🌟 Step 8 — Connect to MongoDB and start the server
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
  });
