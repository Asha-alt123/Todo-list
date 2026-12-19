const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("count");

let todos = [];

// Small helper around fetch for talking to the Flask backend
async function api(path, options = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.status === 204 ? null : res.json();
}

async function loadTodos() {
  try {
    todos = await api("/api/todos");
  } catch (err) {
    count.textContent = "Could not reach the server.";
    return;
  }
  render();
}

function render() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const text = document.createElement("span");
    text.textContent = todo.title;
    text.addEventListener("click", async () => {
      await api(`/api/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({ done: !todo.done }),
      });
      loadTodos();
    });

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";
    del.addEventListener("click", async () => {
      await api(`/api/todos/${todo.id}`, { method: "DELETE" });
      loadTodos();
    });

    li.append(text, del);
    list.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.done).length;
  count.textContent = todos.length
    ? `${remaining} of ${todos.length} tasks remaining`
    : "No tasks yet. Add one above!";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  await api("/api/todos", { method: "POST", body: JSON.stringify({ title }) });
  input.value = "";
  loadTodos();
});

loadTodos();
