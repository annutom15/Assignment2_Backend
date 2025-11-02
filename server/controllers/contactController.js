import Contact from "../models/contact.js";

// ✅ CREATE
export const createContact = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ message: "❌ Error creating contact", error: err });
  }
};

// ✅ READ ALL
export const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching contacts", error: err });
  }
};

// ✅ READ ONE
export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching contact", error: err });
  }
};

// ✅ UPDATE
export const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ message: "❌ Error updating contact", error: err });
  }
};

// ✅ DELETE ONE
export const deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "🗑️ Contact deleted!" });
  } catch (err) {
    res.status(500).json({ message: "❌ Error deleting contact", error: err });
  }
};

// ✅ DELETE ALL (optional)
export const deleteAllContacts = async (req, res) => {
  try {
    await Contact.deleteMany();
    res.json({ message: "🗑️ All contacts deleted!" });
  } catch (err) {
    res.status(500).json({ message: "❌ Error deleting all contacts", error: err });
  }
};
