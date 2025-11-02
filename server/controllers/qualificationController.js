import Qualification from "../models/qualification.js";

// ✅ CREATE
export const createQualification = async (req, res) => {
  try {
    const qualification = new Qualification(req.body);
    await qualification.save();
    res.status(201).json(qualification);
  } catch (err) {
    res.status(500).json({ message: "❌ Error creating qualification", error: err });
  }
};

// ✅ READ ALL
export const getAllQualifications = async (req, res) => {
  try {
    const qualifications = await Qualification.find();
    res.json(qualifications);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching qualifications", error: err });
  }
};

// ✅ READ ONE
export const getQualificationById = async (req, res) => {
  try {
    const qualification = await Qualification.findById(req.params.id);
    if (!qualification)
      return res.status(404).json({ message: "Qualification not found" });
    res.json(qualification);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching qualification", error: err });
  }
};

// ✅ UPDATE
export const updateQualification = async (req, res) => {
  try {
    const qualification = await Qualification.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(qualification);
  } catch (err) {
    res.status(500).json({ message: "❌ Error updating qualification", error: err });
  }
};

// ✅ DELETE ONE
export const deleteQualification = async (req, res) => {
  try {
    await Qualification.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑️ Qualification deleted!" });
  } catch (err) {
    res.status(500).json({ message: "❌ Error deleting qualification", error: err });
  }
};

// ✅ DELETE ALL (optional)
export const deleteAllQualifications = async (req, res) => {
  try {
    await Qualification.deleteMany();
    res.json({ message: "🗑️ All qualifications deleted!" });
  } catch (err) {
    res.status(500).json({ message: "❌ Error deleting all qualifications", error: err });
  }
};
