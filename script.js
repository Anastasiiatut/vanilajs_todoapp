const classNames = {
  TODO_ITEM: "todo-container",
  TODO_CHECKBOX: "todo-checkbox",
  TODO_TEXT: "todo-text",
  TODO_DELETE: "todo-delete",
};

var todos = [];

const list = document.getElementById("todo-list");
const itemCountSpan = document.getElementById("item-count");
const uncheckedCountSpan = document.getElementById("unchecked-count");

function removeTodo(index) {
  todos.splice(index, 1);
  list.innerHTML = "";
  for (let i = 0; i < todos.length; i++) {
    const listItem = document.createElement("li");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");
    const deleteButton = document.createElement("button");
    checkbox.type = "checkbox";
    checkbox.checked = todos[i].checked;
    checkbox.className = classNames.TODO_CHECKBOX;
    checkbox.addEventListener("change", () => {
      todos[i].checked = checkbox.checked;
      updateCount();
    });
    text.className = classNames.TODO_TEXT;
    text.textContent = todos[i].text;
    deleteButton.className = classNames.TODO_DELETE;
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => removeTodo(i));
    listItem.appendChild(checkbox);
    listItem.appendChild(text);
    listItem.appendChild(deleteButton);
    list.appendChild(listItem);
  }
  updateCount();
}

function updateCount() {
  itemCountSpan.textContent = todos.length;
  uncheckedCountSpan.textContent = todos.filter((todo) => !todo.checked).length;
}

function newTodo() {
  let text_content = prompt("Enter your todo item");
  todos.push({ text: text_content, checked: false });
  const index = todos.length - 1;
  const listItem = document.createElement("li");
  const checkbox = document.createElement("input");
  const text = document.createElement("span");
  const deleteButton = document.createElement("button");
  checkbox.type = "checkbox";
  checkbox.className = classNames.TODO_CHECKBOX;
  checkbox.addEventListener("change", () => {
    todos[index].checked = checkbox.checked;
    updateCount();
  });
  text.className = classNames.TODO_TEXT;
  text.textContent = text_content;
  deleteButton.className = classNames.TODO_DELETE;
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => removeTodo(index));
  listItem.appendChild(checkbox);
  listItem.appendChild(text);
  listItem.appendChild(deleteButton);
  list.appendChild(listItem);
  updateCount();
}
