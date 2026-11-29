"use strict";

const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const descriptionInput = document.querySelector("#task-description");
const submitButton = document.querySelector("#task-submit");
const taskList = document.querySelector("#task-list");
const statusMessage = document.querySelector("#status-message");

let config;
let editingId = null;

function showMessage(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? "red" : "";
}

function taskUrl(query = "") {
  const base = config.supabaseUrl.replace(/\/+$/, "");
  return `${base}/rest/v1/${config.tableName}${query}`;
}

async function request(query = "", options = {}) {
  const response = await fetch(taskUrl(query), {
    ...options,
    headers: {
      apikey: config.supabasePublishableKey,
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    throw new Error(await response.text() || `HTTP ${response.status}`);
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

function makeButton(text, className, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.className = className;
  button.addEventListener("click", action);
  return button;
}

function displayTasks(tasks) {
  taskList.replaceChildren();

  if (tasks.length === 0) {
    taskList.textContent = "No tasks yet. Add one above.";
    return;
  }

  for (const task of tasks) {
    const item = document.createElement("article");
    item.className = "task-item";
    item.dataset.id = task.id;

    const title = document.createElement("h3");
    title.className = "task-title";
    title.textContent = task.title;

    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description || "No description.";

    const status = document.createElement("p");
    status.className = "task-status";
    status.textContent = task.completed ? "Completed" : "Incomplete";

    const toggleButton = makeButton(
      task.completed ? "Mark Incomplete" : "Mark Complete",
      "toggle-task",
      () => toggleTask(task)
    );

    const editButton = makeButton("Edit", "edit-task", () => {
      editingId = task.id;
      titleInput.value = task.title;
      descriptionInput.value = task.description || "";
      submitButton.textContent = "Save Changes";
      titleInput.focus();
      showMessage("Editing task.");
    });

    const deleteButton = makeButton("Delete", "delete-task", () => {
      deleteTask(task);
    });

    item.append(
      title,
      description,
      status,
      toggleButton,
      editButton,
      deleteButton
    );

    taskList.append(item);
  }
}

async function loadTasks() {
  const tasks = await request("?select=*");
  displayTasks(tasks);
  showMessage(`${tasks.length} task(s) loaded.`);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!title) {
    showMessage("Please enter a task title.", true);
    return;
  }

  submitButton.disabled = true;

  try {
    if (editingId === null) {
      await request("", {
        method: "POST",
        body: JSON.stringify({
          title,
          description,
          completed: false
        })
      });
      showMessage("Task added.");
    } else {
      await request(`?id=eq.${encodeURIComponent(editingId)}`, {
        method: "PATCH",
        body: JSON.stringify({ title, description })
      });
      showMessage("Task updated.");
    }

    editingId = null;
    form.reset();
    submitButton.textContent = "Add Task";
    await loadTasks();
  } catch (error) {
    showMessage(`Could not save task: ${error.message}`, true);
  } finally {
    submitButton.disabled = false;
  }
});

async function toggleTask(task) {
  try {
    await request(`?id=eq.${encodeURIComponent(task.id)}`, {
      method: "PATCH",
      body: JSON.stringify({ completed: !task.completed })
    });
    await loadTasks();
  } catch (error) {
    showMessage(`Could not change task: ${error.message}`, true);
  }
}

async function deleteTask(task) {
  if (!confirm(`Delete "${task.title}"?`)) return;

  try {
    await request(`?id=eq.${encodeURIComponent(task.id)}`, {
      method: "DELETE"
    });
    await loadTasks();
    showMessage("Task deleted.");
  } catch (error) {
    showMessage(`Could not delete task: ${error.message}`, true);
  }
}

async function startApp() {
  try {
    const response = await fetch("./config.json");
    if (!response.ok) throw new Error("Could not load config.json.");

    config = await response.json();
    await loadTasks();
  } catch (error) {
    showMessage(`Setup or loading error: ${error.message}`, true);
  }
}

startApp();
