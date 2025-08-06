// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const errorDiv = document.getElementById('formError');
  if (!name || !email) {
    errorDiv.textContent = "Please fill all fields.";
    return;
  }
  // Basic email regex check
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    errorDiv.textContent = "Enter a valid email address.";
    return;
  }
  errorDiv.textContent = "";
  alert("Form submitted! Thank you, " + name + " for contacting us!");
  document.getElementById('contactForm').reset();
});

// To-Do List with tasks, edit, reminders and beep
let tasks = [];
function addTask() {
  const input = document.getElementById('todoInput');
  const dueTimeInput = document.getElementById('todoTime');
  const taskText = input.value.trim();
  const dueTime = dueTimeInput.value;

  if (!taskText) {
    alert("Please enter a task description.");
    return;
  }

  const id = Date.now();
  const task = {
    id,
    text: taskText,
    due: dueTime,
    timerSet: false,
  };
  tasks.push(task);

  input.value = '';
  dueTimeInput.value = '';
  renderTasks();
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const newText = prompt("Update the task:", task.text);
  if (newText !== null && newText.trim() !== '') {
    task.text = newText.trim();
    renderTasks();
  }
}

function removeTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}

function setReminder(task) {
  if (task.due && !task.timerSet) {
    const dueDate = new Date(task.due);
    const tenMinBefore = new Date(dueDate.getTime() - 10 * 60000);
    const now = new Date();

    if (tenMinBefore > now) {
      const timeout = tenMinBefore.getTime() - now.getTime();
      task.timerSet = true;

      setTimeout(() => {
        const beepAudio = document.getElementById('beep-audio');
        beepAudio.currentTime = 0;
        beepAudio.play();

        alert(`Reminder: "${task.text}" is due in 10 minutes!`);
      }, timeout);
    }
  }
}
function renderTasks() {
  const ul = document.getElementById('todoList');
  ul.innerHTML = '';
  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    // Text container
    const taskSpan = document.createElement('span');
    taskSpan.className = 'todo-text';
    taskSpan.textContent = task.text;
    // Due time container
    const dueSpan = document.createElement('span');
    dueSpan.className = 'todo-due';
    if (task.due) {
      const dueDate = new Date(task.due);
      dueSpan.textContent = `(Due: ${dueDate.toLocaleString()})`;
    }
    // Action buttons container
    const actions = document.createElement('span');
    actions.className = 'todo-actions';

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', `Edit task: ${task.text}`);
    editBtn.onclick = () => editTask(task.id);
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.setAttribute('aria-label', `Remove task: ${task.text}`);
    removeBtn.onclick = () => removeTask(task.id);
    actions.appendChild(editBtn);
    actions.appendChild(removeBtn);
    li.appendChild(taskSpan);
    li.appendChild(dueSpan);
    li.appendChild(actions);
    ul.appendChild(li);
    if (task.due) setReminder(task);
  });
}
document.getElementById('todoInput').addEventListener('keyup', function (e) {
  if (e.key === 'Enter') addTask();
});
