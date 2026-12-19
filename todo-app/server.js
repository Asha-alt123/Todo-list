const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Data is stored in a JSON file so it can live on a Docker volume
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const DB_FILE = path.join(DATA_DIR, "todos.json");

fs.mkdirSync(DATA_DIR, { recursive: true });

function readTodos() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    return { nextId: 1, todos: [] };
  }
}

function writeTodos(db) {
  // Write to a temp file first, then rename, so the file is never half-written
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
  fs.renameSync(tmp, DB_FILE);
}

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/todos", (req, res) => {
  res.json(readTodos().todos);
});

app.post("/api/todos", (req, res) => {
  const title = String((req.body && req.body.title) || "").trim();
  if (!title) return res.status(400).json({ error: "title is required" });

  const db = readTodos();
  const todo = { id: db.nextId++, title, done: false };
  db.todos.push(todo);
  writeTodos(db);
  res.status(201).json(todo);
});

app.patch("/api/todos/:id", (req, res) => {
  const db = readTodos();
  const todo = db.todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "not found" });

  const body = req.body || {};
  if ("done" in body) todo.done = Boolean(body.done);
  if (typeof body.title === "string" && body.title.trim()) todo.title = body.title.trim();
  writeTodos(db);
  res.json(todo);
});

app.delete("/api/todos/:id", (req, res) => {
  const db = readTodos();
  const index = db.todos.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "not found" });

  db.todos.splice(index, 1);
  writeTodos(db);
  res.status(204).end();
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Todo app running on http://localhost:${PORT}`);
});
