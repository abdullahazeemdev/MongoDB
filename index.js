import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./model/user.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database is connected");
  } catch (error) {
    console.log("Database connection failed:", error.message);
    process.exit(1);
  }
};

// Routes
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

// Create User
app.post("/user", async (req, res) => {
  try {
    const userData = {
      name: "Abdullah",
      age: 18,
      email: "abdullah@example.com",
      password: "1233445566",
    };

    const user = new User(userData);
    await user.save();

    res.status(201).json({
      status: true,
      message: "User signup successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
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
