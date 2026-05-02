const router = require("express").Router();
const Project = require("../models/Project");
const auth = require("../middleware/auth");


// ✅ CREATE PROJECT (ADMIN ONLY)
router.post("/create", auth, async (req, res) => {
  try {
    console.log("User:", req.user);

    const { name, description } = req.body;

    // 🔐 only admin can create project
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin only" });
    }

    // validation
    if (!name || name.trim() === "") {
      return res.status(400).json({ msg: "Project name is required" });
    }

    // optional: prevent duplicate names
    const exists = await Project.findOne({ name });
    if (exists) {
      return res.status(400).json({ msg: "Project already exists" });
    }

    const project = await Project.create({
      name: name.trim(),
      description: description || "",
      createdBy: req.user.id,
      members: [req.user.id]
    });

    res.status(201).json(project);

  } catch (err) {
    console.log("CREATE PROJECT ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
});


// ✅ ADD MEMBER (ADMIN ONLY)
router.post("/add-member", auth, async (req, res) => {
  try {
    const { projectId, userId } = req.body;

    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin only" });
    }

    if (!projectId || !userId) {
      return res.status(400).json({ msg: "projectId & userId required" });
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      { $addToSet: { members: userId } },
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }

    res.json(project);

  } catch (err) {
    console.log("ADD MEMBER ERROR:", err);
    res.status(500).json({ msg: "Error adding member" });
  }
});


// ✅ GET MY PROJECTS
router.get("/my", auth, async (req, res) => {
  try {
    const projects = await Project.find({
      members: req.user.id
    })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(projects);

  } catch (err) {
    console.log("GET PROJECTS ERROR:", err);
    res.status(500).json({ msg: "Error fetching projects" });
  }
});


// ✅ DELETE PROJECT (ADMIN ONLY)
router.delete("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin only" });
    }

    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: "Project not found" });
    }

    res.json({ msg: "Project deleted" });

  } catch (err) {
    console.log("DELETE PROJECT ERROR:", err);
    res.status(500).json({ msg: "Error deleting project" });
  }
});


module.exports = router;