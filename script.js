<<<<<<< HEAD
let btn =document.querySelector("button");
let input =document.querySelector("input");
let wordInfo=document.querySelector(".word-info");
 

btn.addEventListener("click", ()=>{
    if(input.value.trim()===""){
        alert("Please enter a word");
        return;
    }
  
    getData(input.value);
    wordInfo.style.display="block";
    input.value="";
    input.focus();
});



function addData(word, meaning, partOfSpeech ,synonyms,antonyms) {
  let h = document.createElement("h1");
  h.textContent = word;

  let p1 = document.createElement("p");
  p1.textContent = `Meaning: ${meaning}`;

  let p2 = document.createElement("p");
  p2.textContent = `Part of Speech: ${partOfSpeech}`;

  let p3 = document.createElement("p");
  p3.textContent = `Synonyms: ${synonyms}`;

  let p4 = document.createElement("p");
  p4.textContent = `antonyms: ${antonyms}`;

  wordInfo.appendChild(h);
  wordInfo.appendChild(p1);
  wordInfo.appendChild(p2);
  wordInfo.appendChild(p3);
  wordInfo.appendChild(p4);
}
async function getData(value) {
  try {
    let response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${value}`
    );

    let data = await response.json();

    // check if API returned error object
    if (!Array.isArray(data)) {
      throw new Error("Word not found");
    }

    let word = data[0].word;
    let meaning = data[0].meanings[0].definitions[0].definition;
    let partOfSpeech = data[0].meanings[0].partOfSpeech;

    let synonyms =
      data[0].meanings[0].synonyms.length > 0
        ? data[0].meanings[0].synonyms.join(", ")
        : "Not available";

    let antonyms =
      data[0].meanings[0].antonyms.length > 0
        ? data[0].meanings[0].antonyms.join(", ")
        : "Not available";

    wordInfo.innerHTML = ""; // clear previous result
    addData(word, meaning, partOfSpeech, synonyms, antonyms);
  } catch (error) {
    alert("Word not found in dictionary");
  }
=======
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
>>>>>>> 8a092350bdd84832794d02abcf1296f959a84f91
}
