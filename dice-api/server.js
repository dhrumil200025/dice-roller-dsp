const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

const corsOptions = {
  origin: "*",
  methods: "GET,POST,OPTIONS",
};
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/wakeup", cors(corsOptions), (req, res) => {
  res.json({ status: "awake", time: new Date().toISOString() });
});

app.get("/api/roll", cors(corsOptions), (req, res) => {
  const sides = Math.max(2, parseInt(req.query.sides || "6", 10));
  const count = Math.max(1, parseInt(req.query.count || "1", 10));
  const rolls = [];
  for (let i = 0; i < count; i++) {
    rolls.push(1 + Math.floor(Math.random() * sides));
  }
  res.json({ sides, count, rolls, total: rolls.reduce((a, b) => a + b, 0) });
});

app.get("/api/roll-nocors", (req, res) => {
  const sides = Math.max(2, parseInt(req.query.sides || "6", 10));
  const roll = 1 + Math.floor(Math.random() * sides);
  res.json({ sides, roll, message: "this route has no CORS" });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Dice API listening on port ${PORT}`);
});
