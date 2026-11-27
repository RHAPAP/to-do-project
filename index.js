let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.getElementById("to-do__item-template");
const storageKey = "tasks";

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  return savedTasks === null ? items : JSON.parse(savedTasks);
}

function createItem(item) {
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    saveCurrentTasks();
  });

  duplicateButton.addEventListener("click", () => {
    listElement.prepend(createItem(textElement.textContent));
    saveCurrentTasks();
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    saveCurrentTasks();
  });

  return clone;
}

function getTasksFromDOM() {
  const tasks = [];
  const textElements = listElement.querySelectorAll(".to-do__item-text");

  textElements.forEach((textElement) => {
    tasks.push(textElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function saveCurrentTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) {
    return;
  }

  listElement.prepend(createItem(item));
  saveCurrentTasks();
  inputElement.value = "";
});

items = loadTasks();
items.forEach((item) => {
  listElement.append(createItem(item));
});
