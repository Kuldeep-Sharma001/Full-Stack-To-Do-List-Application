import express from "express";
import cors from "cors";
import connectToDB from "./dbconfig.js";
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs"; 
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;
const jwtKey = process.env.JWT_SECRET_KEY;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),
);

let db, collection, users;

async function startServer() {
  try {
    db = await connectToDB();
    collection = db.collection("ToDos");
    users = db.collection("users");

    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to connect to DB", error);
    process.exit(1);
  }
}
startServer();

// --- Middleware: Verify Token ---
const verifyJwtToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    console.log("no token provided")
    return res
      .status(401)
      .json({ success: false, message: "Access Denied. No token provided." });
  }

  jwt.verify(token, jwtKey, (error, decoded) => {
    if (error) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid or expired token" });
    }
    req.user = decoded;
    next();
  });
};

// --- Routes ---

// 1. Get Tasks 
app.get("/", verifyJwtToken, async (req, res) => {
  try {
    const data = await collection.find({ userId: req.user._id }).toArray();
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// 2. Add Task
app.post("/add", verifyJwtToken, async (req, res) => {
  try {
    const { title, desc } = req.body;

    if (!title || !desc) {
      return res
        .status(400)
        .json({ success: false, message: "Title and Desc are required" });
    }

    const newTask = {
      title,
      desc,
      userId: req.user._id, 
      createdAt: new Date(),
    };

    const result = await collection.insertOne(newTask);

    if (result.acknowledged) {
      res.status(201).json({ success: true, message: "Task added", result });
    } else {
      throw new Error("Insert failed");
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to add task" });
  }
});

// 3. Delete Single Task
app.delete("/delete/:id", verifyJwtToken, async (req, res) => {
  try {
    const id = req.params.id;
    const result = await collection.deleteOne({
      _id: new ObjectId(id),
      userId: req.user._id,
    });

    if (result.deletedCount > 0) {
      res.json({ success: true, message: "Task deleted successfully" });
    } else {
      res
        .status(404)
        .json({ success: false, message: "Task not found or unauthorized" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting task" });
  }
});

// 4. Get Single Task
app.get("/task/:id", verifyJwtToken, async (req, res) => {
  try {
    const id = req.params.id;
    const task = await collection.findOne({
      _id: new ObjectId(id),
      userId: req.user._id,
    });

    if (task) {
      res.json(task);
    } else {
      res.status(404).json({ success: false, message: "Task not found" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// 5. Update Task
app.put("/update/:id", verifyJwtToken, async (req, res) => {
  try {
    const id = req.params.id;
    const { title, desc } = req.body;

    const result = await collection.updateOne(
      { _id: new ObjectId(id), userId: req.user._id },
      { $set: { title, desc } },
    );

    if (result.modifiedCount > 0) {
      res.json({ success: true, message: "Task updated" });
    } else {
      res.json({
        success: false,
        message: "No changes made or task not found",
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Update failed" });
  }
});

// 6. Delete Multiple Tasks 
app.delete("/delete-multiple", verifyJwtToken, async (req, res) => {
  try {
    let ids = req.body; // Expecting array of strings ["id1", "id2"]

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No IDs provided" });
    }

    const objectIds = ids.map((id) => new ObjectId(id));

   
    const result = await collection.deleteMany({
      _id: { $in: objectIds },
      userId: req.user._id,
    });

    res.json({
      success: true,
      message: `${result.deletedCount} items deleted`,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Batch delete failed" });
  }
});

// --- Auth Routes ---

// 7. Signup 
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "All fields required" });
    }

    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const result = await users.insertOne({
      name,
      email,
      password: hashedPassword,
    });

    res
      .status(201)
      .json({ success: true, message: "User signed up successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Signup failed", error });
  }
});

// 8. Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await users.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

   
    const isMatch = await bcrypt.compare(password, user.password);

    if (isMatch) {
     
      jwt.sign(
        { _id: user._id, email: user.email },
        jwtKey,
        { expiresIn: "5d" },
        (err, token) => {
          if (err)
            return res
              .status(500)
              .json({ success: false, message: "Token generation failed" });

          res.cookie("token", token, {
            httpOnly: true, 
            secure: false, 
            sameSite: "lax",
          });

          res.json({ success: true, message: "Logged in successfully", token });
        },
      );
    } else {
      res.status(400).json({ success: false, message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: "Login failed" });
  }
});

// 9. Logout
app.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out successfully" });
});
