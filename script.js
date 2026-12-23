// The order of the columns. Moving a task = changing its position in this list.
const statuses = ['todo', 'doing', 'done'];

// All our data lives here. The page is always drawn from this array.
let tasks = [
  { id: 1, title: 'Design login page',     priority: 'High',   status: 'todo',  due: '25 Dec' },
  { id: 2, title: 'Write project proposal', priority: 'Medium', status: 'todo',  due: '28 Dec' },
  { id: 3, title: 'Build navbar',          priority: 'Medium', status: 'doing', due: '24 Dec' },
  { id: 4, title: 'Fix footer spacing',    priority: 'Low',    status: 'doing', due: '26 Dec' },
  { id: 5, title: 'Set up Git repo',       priority: 'Low',    status: 'done',  due: '20 Dec' },
  { id: 6, title: 'Choose colour theme',   priority: 'High',   status: 'done',  due: '21 Dec' }
];

// Get the elements we need from the page
const form = document.getElementById('add-form');
const titleInput = document.getElementById('title-input');
const prioritySelect = document.getElementById('priority-select');
const board = document.getElementById('board');

// Draw the whole board from the tasks array
function render() {
  for (const status of statuses) {
    const list = document.getElementById('list-' + status);
    const count = document.getElementById('count-' + status);

    // 1. clear the column
    list.innerHTML = '';

    // 2. get only the tasks that belong to this column
    const columnTasks = tasks.filter(function (task) {
      return task.status === status;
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

// Add a new task when the form is submitted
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
  render();
});

// One click listener for the whole board (event delegation).
// The buttons are created by render(), so we listen on the board instead.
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

  render();
});

// Draw the board once when the page loads
render();