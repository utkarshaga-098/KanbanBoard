// column names in order, moving a task just means going one step left or right
const statuses = ['todo', 'doing', 'done'];

// grabbing stuff from the page
const form = document.getElementById('add-form');
const titleInput = document.getElementById('title-input');
const prioritySelect = document.getElementById('priority-select');
const searchInput = document.getElementById('search-input');
const importButton = document.getElementById('import-button');
const message = document.getElementById('message');
const board = document.getElementById('board');
const columns = document.querySelectorAll('.column');

// save tasks in the browser (localStorage only takes text so we use JSON)
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// get saved tasks back, empty list if there is nothing saved
function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return []; // saved data was broken, just start again
  }
}

// all the tasks live in this array, the board is drawn from it
let tasks = loadTasks();

// whatever is typed in the search box
let searchText = '';

// draws the whole board again
function render() {
  for (const status of statuses) {
    const list = document.getElementById('list-' + status);
    const count = document.getElementById('count-' + status);

    list.innerHTML = '';

    // only tasks for this column that match the search
    const columnTasks = tasks.filter(function (task) {
      const inThisColumn = task.status === status;
      const matchesSearch = task.title.toLowerCase().includes(searchText.toLowerCase());
      return inThisColumn && matchesSearch;
    });

    for (const task of columnTasks) {
      const card = document.createElement('article');
      card.className = 'task-card';
      card.draggable = true;          // lets us drag the card with the mouse
      card.dataset.id = task.id;      // so we know which task is being dragged
      card.innerHTML =
        '<h3 class="task-title"></h3>' +
        '<span class="priority priority-' + task.priority.toLowerCase() + '">' + task.priority + '</span>' +
        '<p class="due-date">Due: ' + task.due + '</p>' +
        '<div class="card-buttons">' +
          '<button data-id="' + task.id + '" data-action="left">&larr;</button>' +
          '<button data-id="' + task.id + '" data-action="right">&rarr;</button>' +
          '<button data-id="' + task.id + '" data-action="delete">Delete</button>' +
        '</div>';

      // textContent so typed html shows as plain text
      card.querySelector('.task-title').textContent = task.title;

      list.appendChild(card);
    }

    count.textContent = columnTasks.length;
  }
}

// add a task
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (title === '') {
    return;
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

// move and delete buttons (one listener on the board because the buttons get redrawn)
board.addEventListener('click', function (event) {
  const action = event.target.dataset.action;
  if (!action) {
    return;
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

// ---------- drag and drop ----------

// when a card starts moving, remember its id
board.addEventListener('dragstart', function (event) {
  if (event.target.classList.contains('task-card')) {
    event.dataTransfer.setData('text/plain', event.target.dataset.id);
  }
});

for (const column of columns) {
  // without preventDefault here the drop never happens
  column.addEventListener('dragover', function (event) {
    event.preventDefault();
    column.classList.add('drag-over');
  });

  // only remove the highlight when the mouse really leaves the column,
  // not when it moves over a card inside it
  column.addEventListener('dragleave', function (event) {
    if (!column.contains(event.relatedTarget)) {
      column.classList.remove('drag-over');
    }
  });

  column.addEventListener('drop', function (event) {
    event.preventDefault();
    column.classList.remove('drag-over');

    const id = Number(event.dataTransfer.getData('text/plain'));
    const task = tasks.find(function (t) {
      return t.id === id;
    });

    if (task) {
      task.status = column.dataset.status;
      saveTasks();
      render();
    }
  });
}

// search, only changes what we see, not the saved data
searchInput.addEventListener('input', function () {
  searchText = searchInput.value;
  render();
});

// import 5 sample tasks from the api
async function importTasks() {
  message.textContent = 'Importing...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');

    if (!response.ok) {
      throw new Error('Bad response');
    }

    const data = await response.json();

    for (const item of data) {
      tasks.push({
        id: Date.now() + item.id, // adding item.id so every id is different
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

// first draw when the page opens
render();