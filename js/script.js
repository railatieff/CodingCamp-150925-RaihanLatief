document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filterTodos = document.getElementById("filter-todos");

  todoForm.addEventListener("submit", addTodo);
  todoList.addEventListener("click", handleTodoClick);
  filterTodos.addEventListener("change", filterTodoItems);

  function addTodo(e) {
    e.preventDefault();

    const todoText = todoInput.value.trim();
    if (todoText === "") {
      alert("Please enter a task.");
      return;
    }

    const todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");

    const todoDate = dateInput.value
      ? formatDate(dateInput.value)
      : "No due date";

    todoItem.innerHTML = `
            <div class="todo-content">
                <span class="todo-text">${todoText}</span>
                <span class="todo-date">${todoDate}</span>
            </div>
            <div class="todo-actions">
                <button class="complete-btn"><i class="fas fa-check"></i></button>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        `;

    todoList.appendChild(todoItem);

    todoInput.value = "";
    dateInput.value = "";
  }

  function handleTodoClick(e) {
    const item = e.target;
    const todoItem = item.closest(".todo-item");

    if (!todoItem) return;

    if (
      item.classList.contains("delete-btn") ||
      item.parentElement.classList.contains("delete-btn")
    ) {
      todoItem.classList.add("fall");
      todoItem.addEventListener("transitionend", () => {
        todoItem.remove();
      });
    }

    if (
      item.classList.contains("complete-btn") ||
      item.parentElement.classList.contains("complete-btn")
    ) {
      todoItem.classList.toggle("completed");
    }
  }

  function filterTodoItems() {
    const todos = todoList.childNodes;
    todos.forEach((todo) => {
      if (todo.nodeType === 1) {
        switch (filterTodos.value) {
          case "all":
            todo.style.display = "flex";
            break;
          case "completed":
            if (todo.classList.contains("completed")) {
              todo.style.display = "flex";
            } else {
              todo.style.display = "none";
            }
            break;
          case "incomplete":
            if (!todo.classList.contains("completed")) {
              todo.style.display = "flex";
            } else {
              todo.style.display = "none";
            }
            break;
        }
      }
    });
  }

  function formatDate(dateString) {
    const options = { year: "numeric", month: "long", day: "numeric" };
    const date = new Date(dateString);

    date.setDate(date.getDate() + 1);
    return date.toLocaleDateString("en-US", options);
  }
});
