const ul = document.querySelector("ul");
const input = document.querySelector("input");
const addBtn = document.querySelector("button");

let editTodo = null;

/* Load Todos on Page Load */
window.addEventListener("DOMContentLoaded", loadTodos);

/* Add / Update Todo */
addBtn.addEventListener("click", () => {
  const value = input.value.trim();

  if (value === "") {
    alert("Please Enter To do");
    return;
  }

  // Update existing todo
  if (editTodo) {
    editTodo.innerText = value;
    updateLocalStorage();
    editTodo = null;
    addBtn.innerText = "Add";
    input.value = "";
    return;
  }

  createTodo(value);
  saveToLocalStorage(value);
  input.value = "";
});

/* Create Todo */
function createTodo(text) {
  const li = document.createElement("li");

  const p = document.createElement("p");
  p.innerText = text;

  const div = document.createElement("div");
  div.className = "div";

  const editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.className = "Editbtn";

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Remove";
  deleteBtn.className = "deletebtn";

  div.append(editBtn, deleteBtn);
  li.append(p, div);
  ul.appendChild(li);
}

/* Event Delegation */
ul.addEventListener("click", (e) => {
  // Delete Todo
  if (e.target.classList.contains("deletebtn")) {
    e.target.closest("li").remove();
    updateLocalStorage();
  }

  // Edit Todo
  if (e.target.classList.contains("Editbtn")) {
    editTodo = e.target.closest("li").querySelector("p");
    input.value = editTodo.innerText;
    input.focus();
    addBtn.innerText = "Update";
  }
});

/* ---------- LocalStorage Functions ---------- */

// Save new todo
function saveToLocalStorage(todo) {
  const todos = getTodos();
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Load todos on refresh
function loadTodos() {
  const todos = getTodos();
  todos.forEach((todo) => createTodo(todo));
}

// Update LocalStorage after edit/delete
function updateLocalStorage() {
  const todos = [];
  document.querySelectorAll("ul li p").forEach((p) => {
    todos.push(p.innerText);
  });
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Get todos
function getTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}
