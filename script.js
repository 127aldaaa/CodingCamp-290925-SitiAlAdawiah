const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task');
const dateInput = document.getElementById('date');
const todoList = document.getElementById('todo-list');
const searchInput = document.getElementById('search');
const deleteAllBtn = document.getElementById('delete-all');

let todos = [];

// buat Tambah tugas
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert('Please fill all fields!');
    return;
  }

  const todo = {
    id: Date.now(),
    task,
    date,
    status: 'Pending'
  };

  todos.push(todo);
  displayTodos();
  form.reset();
});

// buat menampilkan tugas
function displayTodos(filter = '') {
  todoList.innerHTML = '';

  const filteredTodos = todos.filter(todo =>
    todo.task.toLowerCase().includes(filter.toLowerCase())
  );

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  filteredTodos.forEach(todo => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td><span class="status ${todo.status === 'Done' ? 'done' : 'pending'}">${todo.status}</span></td>
      <td>
        <button class="action-btn done-btn" onclick="markDone(${todo.id})">Done</button>
        <button class="action-btn delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
      </td>
    `;

    todoList.appendChild(tr);
  });
}

// buat Hapus satu tugas
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  displayTodos(searchInput.value);
}

// buat nandain selesai
function markDone(id) {
  todos = todos.map(todo => 
    todo.id === id ? { ...todo, status: 'Done' } : todo
  );
  displayTodos(searchInput.value);
}

// buat Hapus semua tugas
deleteAllBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to delete all tasks?')) {
    todos = [];
    displayTodos();
  }
});

// buat Filter/search
searchInput.addEventListener('input', (e) => {
  displayTodos(e.target.value);
});

// Inisialisasi
displayTodos();
