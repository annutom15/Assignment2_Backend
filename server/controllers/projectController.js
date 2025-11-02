import Project from "../models/project.js";

// 🧩 Get all projects
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects", error: err });
  }
};

// 🧩 Get project by ID
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Error fetching project", error: err });
  }
};

// 🧩 Create a project
export const createProject = async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.status(201).json({ message: "✅ Project added!", project });
  } catch (err) {
    res.status(400).json({ message: "Error creating project", error: err });
  }
};

// 🧩 Update a project
export const updateProject = async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Project not found" });
    res.json({ message: "✅ Project updated!", project: updated });
  } catch (err) {
    res.status(400).json({ message: "Error updating project", error: err });
  }
};

// 🧩 Delete a project
export const deleteProject = async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Project not found" });
    res.json({ message: "🗑️ Project deleted!" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting project", error: err });
  }
};
