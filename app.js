const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const message = document.querySelector("#form-message");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const totalCount = document.querySelector("#total-count");
const remainingCount = document.querySelector("#remaining-count");

function updateCounts() {
  const tasks = taskList.querySelectorAll(".task-item");
  const incompleteTasks = taskList.querySelectorAll(
    ".task-item:not(.is-complete)"
  );

  totalCount.textContent = String(tasks.length);
  remainingCount.textContent = String(incompleteTasks.length);
  emptyState.hidden = tasks.length > 0;
}

function createTask(text) {
  const item = document.createElement("li");
  item.className = "task-item";

  const checkbox = document.createElement("input");
  checkbox.className = "task-checkbox";
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", `標記「${text}」為完成`);

  const taskText = document.createElement("span");
  taskText.className = "task-text";
  taskText.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "刪除";
  deleteButton.setAttribute("aria-label", `刪除「${text}」`);

  checkbox.addEventListener("change", () => {
    item.classList.toggle("is-complete", checkbox.checked);
    checkbox.setAttribute(
      "aria-label",
      `${checkbox.checked ? "恢復" : "標記"}「${text}」為${checkbox.checked ? "未完成" : "完成"}`
    );
    updateCounts();
  });

  deleteButton.addEventListener("click", () => {
    item.remove();
    updateCounts();
    input.focus();
  });

  item.append(checkbox, taskText, deleteButton);
  return item;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = input.value.trim();

  if (!taskText) {
    message.textContent = "請輸入待辦事項後再新增。";
    input.focus();
    return;
  }

  taskList.append(createTask(taskText));
  input.value = "";
  message.textContent = "";
  updateCounts();
  input.focus();
});

input.addEventListener("input", () => {
  if (message.textContent) {
    message.textContent = "";
  }
});

updateCounts();
