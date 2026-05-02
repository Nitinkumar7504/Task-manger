const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


// =====================
// ✅ SIGNUP
// =====================
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // validation
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    // check existing user
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    // hash password
    const hashed = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: role === "admin" ? "admin" : "member"
    });

    res.status(201).json({
      msg: "Signup successful",
      userId: user._id
    });

  } catch (err) {
    console.log("SIGNUP ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


// =====================
// ✅ LOGIN (FINAL FIXED)
// =====================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    // =========================
    // 🔴 ADMIN LOGIN (HARDCODE)
    // =========================
    if (email === "admin@gmail.com" && password === "admin785") {

      // find admin user in DB
      const admin = await User.findOne({ email: "admin@gmail.com" });

      if (!admin) {
        return res.status(400).json({
          msg: "Admin not found in DB. Please create admin user first."
        });
      }

      // create token with real Mongo ID
      const token = jwt.sign(
        {
          id: admin._id,   // ✅ IMPORTANT
          role: "admin"
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        msg: "Admin login successful",
        token,
        role: "admin"
      });
    }

    // =========================
    // 🟢 USER LOGIN
    // =========================
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    // compare password
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ msg: "Wrong password" });
    }

    // create token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      msg: "Login successful",
      token,
      role: user.role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


module.exports = router;