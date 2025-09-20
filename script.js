document.addEventListener("DOMContentLoaded", () => {

  const todoInput = document.getElementById("todoInput");
  const addTodoBtn = document.getElementById("addTodo");
  const todoList = document.getElementById("todoList"); 

  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.className =
        "flex items-center justify-between bg-gray-50 p-3 rounded-md shadow-sm";

      li.innerHTML = `
                <div class="flex items-center space-x-2">
                    <input type="checkbox" class="form-checkbox h-5 w-5 text-blue-500" ${
                      todo.completed ? "checked" : ""
                    }>
                    <span class="todo-text ${
                      todo.completed
                        ? "line-through text-gray-500"
                        : "text-gray-800"
                    }">${todo.text}</span>
                </div>
                <div class="space-x-2">
                    <button class="edit-btn text-blue-500 hover:text-blue-700">Edit</button>
                    <button class="delete-btn text-red-500 hover:text-red-700">Delete</button>
                </div>
            `;

      const checkbox = li.querySelector('input[type="checkbox"]');

      checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked; 
        saveTodos(); 
        renderTodos();
      });

    }