function addTask() {
  const input = document.getElementById("taskInput");
  const tasktext = input.value.trim();

  if (tasktext === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleTask(this)">${tasktext}</span>
    <button onclick="deleteTask(this)">x</button>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function deleteTask(btn) {
  btn.parentElement.remove();
}

function toggleTask(span) {
  span.classList.toggle("completed");
}
