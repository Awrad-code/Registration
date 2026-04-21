import express from "express";
import bcrypt from "bcrypt";

const app = express();
const port = 3000;

app.use(express.json());
const users = [];

// Register Route
app.post("/register", async (req, res) => {
  try {
    console.log("Request Body:", req.body);

    const { email, password, role } = req.body || {};

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Email, password, and role are required",
      });
    }
    const findUser = users.find((user) => user.email === email);
    if (findUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({ email, password: hashedPassword, role });
    console.log("Registered Users:", users);

    res.status(201).json({
      message: "Registered successfully",
      users,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});


// Login Route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    const findUser = users.find((user) => user.email === email);
    if (!findUser) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, findUser.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      message: "Login successful",
      role: findUser.role,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
