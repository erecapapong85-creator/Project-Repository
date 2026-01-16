let tasks = [];

// Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');

// CREATE
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  if (taskInput.value.trim() === '') return;

  tasks.push({ text: taskInput.value, completed: false });
  taskInput.value = '';
  renderTasks();
}

// READ
function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    const taskDiv = document.createElement('div');
    taskDiv.className = 'task' + (task.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.onclick = () => toggleTask(index);

    const span = document.createElement('span');
    span.textContent = task.text;

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(span);

    const actions = document.createElement('div');
    actions.className = 'actions';

    // UPDATE
    const doneBtn = document.createElement('button');
    doneBtn.className = 'done-btn';
    doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
    doneBtn.onclick = () => toggleTask(index);

    // DELETE
    const clearBtn = document.createElement('button');
    clearBtn.className = 'clear-btn';
    clearBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    clearBtn.onclick = () => deleteTask(index);

    actions.appendChild(doneBtn);
    actions.appendChild(clearBtn);

    li.appendChild(taskDiv);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

// UPDATE
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();

  // Pop animation feedback
  const listItems = document.querySelectorAll('#taskList li .task');
  const taskDiv = listItems[index];
  taskDiv.classList.add('done-pop');

  // Remove class after animation completes
  setTimeout(() => {
    taskDiv.classList.remove('done-pop');
  }, 300); // same as animation duration
}

// DELETE (Single)
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// DELETE (Bulk)
clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
});

// POP-UP
function showPopup() {
  const popup = document.getElementById("popup");
  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.remove("show");
  }, 1200);
}
