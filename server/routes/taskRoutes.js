const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/auth");


// =============================
// ✅ CREATE TASK (ADMIN ONLY)
// =============================
router.post("/create", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied (Admin only)" });
    }

    const { title, description, assignedTo, projectId, dueDate } = req.body;

    // ✅ FIXED validation
    if (!title || !assignedTo || !projectId) {
      return res.status(400).json({
        msg: "Title, Project & Assigned User required"
      });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo,
      project: projectId,   // 🔥 FIXED
      dueDate
    });

    res.json(task);

  } catch (err) {
    console.log("CREATE TASK ERROR:", err);
    res.status(500).json({ msg: "Error creating task" });
  }
});


// =============================
// ✅ GET MY TASKS
// =============================
router.get("/my", auth, async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.user.id
    })
      .populate("project", "name")
      .populate("assignedTo", "name email");

    res.json(tasks);

  } catch (err) {
    res.status(500).json({ msg: "Error fetching tasks" });
  }
});


// =============================
// ✅ GET TASKS BY PROJECT
// =============================
router.get("/project/:projectId", auth, async (req, res) => {
  try {
    const tasks = await Task.find({
      project: req.params.projectId
    })
      .populate("assignedTo", "name")
      .populate("project", "name");

    res.json(tasks);

  } catch (err) {
    res.status(500).json({ msg: "Error fetching project tasks" });
  }
});


// =============================
// ✅ UPDATE TASK STATUS
// =============================
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    if (task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not your task" });
    }

    if (!["pending", "completed"].includes(req.body.status)) {
      return res.status(400).json({ msg: "Invalid status" });
    }

    task.status = req.body.status;
    await task.save();

    res.json(task);

  } catch (err) {
    res.status(500).json({ msg: "Error updating task" });
  }
});


// =============================
// ✅ DELETE TASK (ADMIN ONLY)
// =============================
router.delete("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Admin only" });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.json({ msg: "Task deleted" });

  } catch (err) {
    res.status(500).json({ msg: "Error deleting task" });
  }
});


module.exports = router;