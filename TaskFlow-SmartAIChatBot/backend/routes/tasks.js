import express from "express";

const router = express.Router();
let tasks = [];

// Get all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// Add a task
router.post("/", (req, res) => {
  const { task } = req.body;
  if (task) {
    tasks.push({ id: Date.now(), task, completed: false });
    res.json({ success: true });
  } else {
    res.status(400).json({ success: false, error: "Task required" });
  }
});

// Toggle completion
router.put("/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.map(t =>
    t.id == id ? { ...t, completed: !t.completed } : t
  );
  res.json({ success: true });
});

// Delete a task
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t.id != id);
  res.json({ success: true });
});

export default router;