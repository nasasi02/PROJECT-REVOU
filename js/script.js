// === Variabel global ===
let todos = JSON.parse(localStorage.getItem("todos")) || [];

const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const emptyMsg = document.getElementById("empty-msg");
const filterSelect = document.getElementById("filter-select");
const sortSelect = document.getElementById("sort-select");
const searchInput = document.getElementById("search-input");
const clearAll = document.getElementById("clear-all");

// === Simpan & render ===
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
  todoList.innerHTML = "";
  let filtered = [...todos];

  const filterVal = filterSelect.value;
  const sortVal = sortSelect.value;
  const searchVal = searchInput.value.toLowerCase();

  const today = new Date().toISOString().split("T")[0];
  if (filterVal === "pending") filtered = filtered.filter(t => !t.done);
  if (filterVal === "done") filtered = filtered.filter(t => t.done);
  if (filterVal === "today") filtered = filtered.filter(t => t.date === today);

  if (searchVal) {
    filtered = filtered.filter(t => t.text.toLowerCase().includes(searchVal));
  }

  if (sortVal === "date-asc") filtered.sort((a,b)=> a.date.localeCompare(b.date));
  if (sortVal === "date-desc") filtered.sort((a,b)=> b.date.localeCompare(a.date));
  if (sortVal === "created-desc") filtered.sort((a,b)=> b.created - a.created);
  if (sortVal === "created-asc") filtered.sort((a,b)=> a.created - b.created);

  if (filtered.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }
  emptyMsg.style.display = "none";

  filtered.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";
    li.dataset.id = todo.id;
    li.innerHTML = `
      <div>
        <strong>${todo.text}</strong><br>
        <small>${todo.date}</small>
      </div>
      <button class="delete-btn">Hapus</button>
    `;
    todoList.appendChild(li);
  });
}

// === Tambah todo ===
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (!text || !date) return;

  const newTodo = {
    id: Date.now(),
    text,
    date,
    done: false,
    created: Date.now()
  };
  todos.push(newTodo);
  saveTodos();
  renderTodos();

  taskInput.value = "";
  dateInput.value = "";
});

// === Hapus satu todo dengan animasi ===
todoList.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete-btn")) return;
  const li = e.target.closest("li");
  const id = parseInt(li.dataset.id);

  li.classList.add("fade-out");
  setTimeout(() => {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
  }, 300);
});

// === Hapus semua ===
clearAll.addEventListener("click", () => {
  if (confirm("Hapus semua tugas?")) {
    todos = [];
    saveTodos();
    renderTodos();
  }
});

// === Filter, urut, cari ===
[filterSelect, sortSelect, searchInput].forEach(el => {
  el.addEventListener("input", renderTodos);
});

// === Render awal ===
renderTodos();
