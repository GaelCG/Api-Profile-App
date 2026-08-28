const express = require("express");

const app = express();

app.use(express.json());

const profile = {
  name: "Camper Bot",
  hobbies: ["cycling", "boating", "guitar"],
  skills: ["JavaScript", "Node.js", "Express.js"]
};

app.get("/", (req, res) => {
  res.send("Welcome to Camper Bot's homepage!");
});

app.get("/hobbies", (req, res) => {
  res.send("I cycle, go boating, and play guitar.");
});

app.get("/skills", (req, res) => {
  res.send("JavaScript, Node.js, and Express.js!");
});

app.get("/api/profile", (req, res) => {
  res.json(profile);
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "camper-bot-profile-api"
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl
  });
});

module.exports = app;
