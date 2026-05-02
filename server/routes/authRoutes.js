const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    
    const hashed = await bcrypt.hash(password, 10);

  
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


router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    if (email === "admin@gmail.com" && password === "admin785") {

    
      const admin = await User.findOne({ email: "admin@gmail.com" });

      if (!admin) {
        return res.status(400).json({
          msg: "Admin not found in DB. Please create admin user first."
        });
      }

      const token = jwt.sign(
        {
          id: admin._id,   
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

    
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(400).json({ msg: "Wrong password" });
    }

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