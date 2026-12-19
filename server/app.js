const express = require("express");
const cors = require("cors");

const OBJECT_ID_PATTERN = /^[a-f\\d]{24}$/i;

function createApp(Project = require("./models/Project")) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/api/events", async (req, res) => {
    try {
      const projects = await Project.find();
      return res.json(projects);
    } catch {
      return res.status(500).json({ message: "Unable to get projects" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    if (!OBJECT_ID_PATTERN.test(req.params.id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    try {
      const project = await Project.findById(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      return res.json(project);
    } catch {
      return res.status(500).json({ message: "Unable to get project" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const project = await Project.create(req.body);
      return res.json(project);
    } catch {
      return res.status(400).json({ message: "Invalid project details" });
    }
  });

  app.put("/api/events/:id", async (req, res) => {
    if (!OBJECT_ID_PATTERN.test(req.params.id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    try {
      const project = await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true },
      );
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      return res.json(project);
    } catch {
      return res.status(400).json({ message: "Unable to update project" });
    }
  });

  app.delete("/api/events/:id", async (req, res) => {
    if (!OBJECT_ID_PATTERN.test(req.params.id)) {
      return res.status(400).json({ message: "Invalid project ID" });
    }

    try {
      const project = await Project.findByIdAndDelete(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      return res.json({ message: "Project deleted" });
    } catch {
      return res.status(500).json({ message: "Unable to delete project" });
    }
  });

  return app;
}

module.exports = { createApp };
