import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: { type: String, trim: true },
  lastName: { type: String, trim: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, enum: ["client", "admin", "instructor"], default: "client" },
}, { timestamps: true });

export default mongoose.model("User", userSchema);
