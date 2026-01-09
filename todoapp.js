let todos = JSON.parse(localStorage.getItem("todos")) || [];

/* LOAD TODO LIST */
function loadTodos(filtered = null) {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    const items = filtered || todos;

    items.forEach((todo, i) => {
        const item = document.createElement("li");
        item.className = "todo-item" + (todo.completed ? " completed" : "");

        item.innerHTML = `
            <div class="todo-left">
                <span><strong>${todo.text}</strong></span>
                <span class="priority">Priority: ${todo.priority}</span>
                ${todo.date ? `<span class="date">Due: ${todo.date}</span>` : ""}
            </div>

            <div class="todo-buttons">
                <button class="todo-btn complete-btn" onclick="toggleComplete(${i})">✔</button>
                <button class="todo-btn edit-btn" onclick="editTodo(${i})">✎</button>
                <button class="todo-btn delete-btn" onclick="deleteTodo(${i})">✖</button>
            </div>
        `;

        list.appendChild(item);
    });
}

function addTodo() {
    const text = document.getElementById("todo-input").value.trim();
    const priority = document.getElementById("todo-priority").value;
    const date = document.getElementById("todo-date").value;

    if (text === "") return alert("Enter a task!");

    todos.push({ text, priority, date, completed: false });
    localStorage.setItem("todos", JSON.stringify(todos));

    document.getElementById("todo-input").value = "";
    document.getElementById("todo-date").value = "";

    loadTodos();
}

function toggleComplete(i) {
    todos[i].completed = !todos[i].completed;
    localStorage.setItem("todos", JSON.stringify(todos));
    loadTodos();
}

function deleteTodo(i) {
    todos.splice(i, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    loadTodos();
}

function editTodo(i) {
    let newText = prompt("Edit your task:", todos[i].text);
    if (newText === null || newText.trim() === "") return;

    todos[i].text = newText.trim();
    localStorage.setItem("todos", JSON.stringify(todos));
    loadTodos();
}

function filterTodos() {
    const q = document.getElementById("search-todo").value.toLowerCase();

    const filtered = todos.filter(t => t.text.toLowerCase().includes(q));
    loadTodos(filtered);
}

function sortTodos() {
    const type = document.getElementById("sort-todo").value;

    if (type === "az") todos.sort((a, b) => a.text.localeCompare(b.text));
    if (type === "za") todos.sort((a, b) => b.text.localeCompare(a.text));
    if (type === "priority") todos.sort((a, b) => b.priority.localeCompare(a.priority));
    if (type === "date") todos.sort((a, b) => (a.date || "") > (b.date || "") ? 1 : -1);
    if (type === "completed") todos.sort((a, b) => a.completed - b.completed);

    localStorage.setItem("todos", JSON.stringify(todos));
    loadTodos();
}

function clearAllTodos() {
    if (!confirm("Delete all tasks?")) return;

    todos = [];
    localStorage.setItem("todos", JSON.stringify(todos));
    loadTodos();
}
