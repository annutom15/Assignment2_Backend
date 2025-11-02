import mongoose from "mongoose";

const qualificationSchema = new mongoose.Schema({
  title: String,          // like "10th Grade" or "IELTS"
  firstname: String,
  lastname: String,
  email: String,
  completion: Date,       // when you finished
  description: String     // short info about it
});

export default mongoose.model("Qualification", qualificationSchema);
