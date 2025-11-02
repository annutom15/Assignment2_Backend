import jwt from "jsonwebtoken";
import User from "../models/user.js";
import bcrypt from "bcryptjs";
// Get all users
export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    res.status(201).json({ message: "✅ User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "❌ Error registering user", error: err });
  }
};
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.ANNU, { expiresIn: "1h" });
    res.json({ message: "✅ Login successful!", token });
  } catch (err) {
    res.status(500).json({ message: "❌ Error logging in", error: err });
  }
};
// Add new user (Signup)
export const addUser = async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ message: "✅ User added!", user });
};

// Delete all users
export const deleteAllUsers = async (req, res) => {
  await User.deleteMany();
  res.json({ message: "🗑️ All users deleted!" });
};

// Get one user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "❌ User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching user", error: err });
  }
};

// Update one user by ID
export const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ message: "❌ User not found" });
    res.json({ message: "📝 User updated!", user });
  } catch (err) {
    res.status(500).json({ message: "❌ Error updating user", error: err });
  }
};

// Delete one user by ID
export const deleteUserById = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "❌ User not found" });
    res.json({ message: "🗑️ User deleted!" });
  } catch (err) {
    res.status(500).json({ message: "❌ Error deleting user", error: err });
  }
};
