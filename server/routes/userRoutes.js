const router = require("express").Router();
const User = require("../models/User");
const auth = require("../middleware/auth");

router.get("/", auth, async (req, res) => {
  try {
    

    const users = await User.find().select("_id name email");

    res.json(users);

  } catch (err) {
    console.log("GET USERS ERROR:", err);
    res.status(500).json({ msg: "Error fetching users" });
  }
});

module.exports = router;