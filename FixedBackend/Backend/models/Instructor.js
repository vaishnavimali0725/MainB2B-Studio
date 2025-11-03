import mongoose from "mongoose";

const instructorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: String,
    phone: String,
    specialty: [String],
    experience: String,
    rating: Number,
    students: Number,
    status: { type: String, default: "active" },
    avatar: String,
    joinDate: Date,
    classes: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Instructor", instructorSchema);
