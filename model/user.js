import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [3, "Name kam az kam 3 characters ka hona chahiye"],
      maxlength: [30, "Name 30 characters se zyada nahi ho sakta"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [18, "Age kam az kam 18 honi chahiye"],
      max: [100, "Age 100 se zyada nahi ho sakti"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Valid email address likhein"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password kam az kam 8 characters ka hona chahiye"],
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
