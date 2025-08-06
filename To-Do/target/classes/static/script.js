const API_BASE_URL = "http://localhost:8081/todo"; // Your backend URL
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

// Fetch and display todos
async function fetchTodos() {
    try {
        const response = await fetch(API_BASE_URL);
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        console.error("Error fetching todos:", error);
        emptyMessage.textContent = "Failed to load todos.";
    }
}

// Render todos on the page
function renderTodos(todos) {
    todoList.innerHTML = ""; // Clear existing

    if (todos.length === 0) {
        emptyMessage.textContent = "No todos yet.";
        return;
    }

    todos.forEach(todo => {
        const card = document.createElement("div");
        card.className = "todo-card";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "todo-checkbox";
        checkbox.checked = todo.iscomplete || false;
        checkbox.addEventListener("change", () => toggleComplete(todo, checkbox.checked));

        const title = document.createElement("span");
        title.textContent = todo.title;
        if (todo.iscomplete) {
            title.style.textDecoration = "line-through";
            title.style.color = "#888";
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTodo(todo.id);

        card.appendChild(checkbox);
        card.appendChild(title);
        card.appendChild(deleteBtn);

        todoList.appendChild(card);
    });
}

// Add a new todo
async function addTodo() {
    const input = document.getElementById("new-todo");
    const title = input.value.trim();
    if (!title) return;

    const newTodo = {
        title: title,
        description: "",
        iscomplete: false
    };

    try {
        const response = await fetch(`${API_BASE_URL}/win`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTodo)
        });

        if (response.ok) {
            input.value = "";
            fetchTodos(); // Refresh
        } else {
            console.error("Failed to add todo");
        }
    } catch (error) {
        console.error("Error adding todo:", error);
    }
}

// Delete a todo
async function deleteTodo(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            fetchTodos();
        } else {
            console.error("Failed to delete todo");
        }
    } catch (error) {
        console.error("Error deleting todo:", error);
    }
}

// Mark as complete/incomplete
async function toggleComplete(todo, isComplete) {
    const updatedTodo = { ...todo, iscomplete: isComplete };

    try {
        const response = await fetch(`${API_BASE_URL}/hi`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTodo)
        });

        if (response.ok) {
            fetchTodos();
        } else {
            console.error("Failed to update todo");
        }
    } catch (error) {
        console.error("Error updating todo:", error);
    }
}

// Initial load
fetchTodos();
