function formatDateTime(date, time) {
  if (!date) return "";
  let d = new Date(date + "T" + (time || "00:00"));

  let year = d.getFullYear();
  let month = String(d.getMonth() + 1).padStart(2, "0");
  let day = String(d.getDate()).padStart(2, "0");
  let hours = String(d.getHours()).padStart(2, "0");
  let minutes = String(d.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskDate = document.getElementById("taskDate");
  let taskTime = document.getElementById("taskTime");
  let taskList = document.getElementById("taskList");

  let taskText = taskInput.value.trim();
  let dateTime = formatDateTime(taskDate.value, taskTime.value);

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.classList.add("task");

  li.innerHTML = `
    <div>
      <span><strong>${taskText}</strong></span>
      <small>${dateTime}</small>
    </div>
    <div class="task-buttons">
      <button class="complete-btn" onclick="completeTask(this)">✔</button>
      <button class="edit-btn" onclick="editTask(this)">✎</button>
      <button class="delete-btn" onclick="deleteTask(this)">🗑</button>
    </div>
  `;

  taskList.appendChild(li);

  taskInput.value = "";
  taskDate.value = "";
  taskTime.value = "";
}

function completeTask(button) {
  let task = button.parentElement.parentElement;
  task.classList.toggle("completed");
}

function editTask(button) {
  let task = button.parentElement.parentElement;
  let taskSpan = task.querySelector("span");
  let currentText = taskSpan.innerText;
  let newText = prompt("Edit your task:", currentText);

  if (newText !== null && newText.trim() !== "") {
    taskSpan.innerText = newText;
  }
}

function deleteTask(button) {
  let task = button.parentElement.parentElement;
  task.remove();
}
