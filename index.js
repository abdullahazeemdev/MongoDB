import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./model/user.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

// mongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database is connected");
  } catch (error) {
    console.log("Database connection failed:", error.message);
  }
};

// routes
app.get("/health", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Health is good",
  });
});

app.get("/", (req, res) => {
  res.status(200).json({
    status: true,
    message: "Hello World",
  });
});

app.post("/user", async (req, res) => {
  try {
    const { name, age, email, password } = req.body;

    if (!name || !age || !email || !password) {
      return res.status(400).json({
        status: false,
        message: "Name, age, email aur password sab zaroori hain",
      });
    }

    if (typeof age !== "number" || age < 18) {
      return res.status(400).json({
        status: false,
        message: "Age aik number honi chahiye aur kam az kam 18 ho",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: false,
        message: "Password kam az kam 8 characters ka hona chahiye",
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(409).json({
        status: false,
        message: "Yeh email pehle se register hai, koi aur email use karein",
      });
    }

    const user = new User({
      name,
      age,
      email,
      password,
    });

    await user.save();

    res.status(201).json({
      status: true,
      message: "User signup successfully",
      data : user
    });
  } catch (error) {

    res.status(500).json({
      status: false,
      message: "Server error: " + error.message,
    });
  }
});

// Start Server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });
};

startServer();