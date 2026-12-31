// The order of the columns. Moving a task = changing its position in this list.
const statuses = ['todo', 'doing', 'done'];

// Get the elements we need from the page
const form = document.getElementById('add-form');
const titleInput = document.getElementById('title-input');
const prioritySelect = document.getElementById('priority-select');
const searchInput = document.getElementById('search-input');
const importButton = document.getElementById('import-button');
const message = document.getElementById('message');
const board = document.getElementById('board');

// ---------- Saving and loading ----------

// Save the tasks array in the browser (localStorage only stores text)
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Read the saved tasks. If nothing is saved, start with an empty array.
function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return []; // saved data was broken, so start fresh
  }
}

// All our data lives here. The page is always drawn from this array.
let tasks = loadTasks();

// What the user typed in the search box
let searchText = '';

// ---------- Drawing the board ----------

function render() {
  for (const status of statuses) {
    const list = document.getElementById('list-' + status);
    const count = document.getElementById('count-' + status);

    // 1. clear the column
    list.innerHTML = '';

    // 2. get the tasks of this column that match the search text
    const columnTasks = tasks.filter(function (task) {
      const inThisColumn = task.status === status;
      const matchesSearch = task.title.toLowerCase().includes(searchText.toLowerCase());
      return inThisColumn && matchesSearch;
    });

    // 3. add one card for each task
    for (const task of columnTasks) {
      const card = document.createElement('article');
      card.className = 'task-card';
      card.innerHTML =
        '<h3 class="task-title"></h3>' +
        '<span class="priority priority-' + task.priority.toLowerCase() + '">' + task.priority + '</span>' +
        '<p class="due-date">Due: ' + task.due + '</p>' +
        '<div class="card-buttons">' +
          '<button data-id="' + task.id + '" data-action="left">&larr;</button>' +
          '<button data-id="' + task.id + '" data-action="right">&rarr;</button>' +
          '<button data-id="' + task.id + '" data-action="delete">Delete</button>' +
        '</div>';

      // textContent keeps the title as plain text (safe if someone types HTML)
      card.querySelector('.task-title').textContent = task.title;

      list.appendChild(card);
    }

    // 4. update the number in the column heading
    count.textContent = columnTasks.length;
  }
}

// ---------- Add a task ----------

form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  const title = titleInput.value.trim();
  if (title === '') {
    return; // ignore empty titles
  }

  tasks.push({
    id: Date.now(),
    title: title,
    priority: prioritySelect.value,
    status: 'todo',
    due: 'Not set'
  });

  titleInput.value = '';
  saveTasks();
  render();
});

// ---------- Move and delete (one listener for the whole board) ----------

board.addEventListener('click', function (event) {
  const action = event.target.dataset.action;
  if (!action) {
    return; // the click was not on one of our buttons
  }

  const id = Number(event.target.dataset.id);
  const task = tasks.find(function (t) {
    return t.id === id;
  });

  if (action === 'delete') {
    if (confirm('Delete "' + task.title + '"?')) {
      tasks = tasks.filter(function (t) {
        return t.id !== id;
      });
    }
  } else {
    const position = statuses.indexOf(task.status);
    if (action === 'left' && position > 0) {
      task.status = statuses[position - 1];
    }
    if (action === 'right' && position < statuses.length - 1) {
      task.status = statuses[position + 1];
    }
  }

  saveTasks();
  render();
});

// ---------- Search ----------

// Runs every time the user types. It only changes what is shown, not the saved data.
searchInput.addEventListener('input', function () {
  searchText = searchInput.value;
  render();
});

// ---------- Import sample tasks from a public API ----------

async function importTasks() {
  message.textContent = 'Importing...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');

    if (!response.ok) {
      throw new Error('Bad response'); // jump to catch
    }

    const data = await response.json();

    // Turn each API item into our own task shape
    for (const item of data) {
      tasks.push({
        id: Date.now() + item.id, // + item.id keeps every id different
        title: item.title,
        priority: 'Medium',
        status: item.completed ? 'done' : 'todo',
        due: 'Not set'
      });
    }

    saveTasks();
    render();
    message.textContent = 'Imported ' + data.length + ' tasks.';
  } catch (error) {
    message.textContent = 'Could not import tasks. Check your internet and try again.';
  }
}

importButton.addEventListener('click', importTasks);

// Draw the board once when the page loads
render();