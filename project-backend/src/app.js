import "dotenv/config";
import express from "express";
import cors from "cors";
import Task from "../models/task.model.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.post("/api/data", async (req, res) => {
  const { title, description } = req.body;
  console.log(req.body);

  if (!title || !description) {
    return res
      .status(400)
      .json({ error: "Title and description are required" });
  }

  const existingdata = await Task.findOne({ title, description });
  if (existingdata) {
    return res
      .status(409)
      .json({
        error: "Task with the same title and description already exists",
      });
  }
  await Task.create({ title, description });
  res.status(201).json({
    message: "Data created successfully",
    data: { title, description },
  });
});
app.get("/api/data", async (req, res) => {
  try {
    const tasks = await Task.find({});
    res.status(200).json({
      message: "Data retrieved successfully",
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve tasks" });
  }
});
export default app;
