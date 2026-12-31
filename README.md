# Kanban Board

A simple Kanban board built with HTML, CSS and JavaScript as part of my SkillMe internship project, TaskFlow.

Live demo: https://utkarshaga-098.github.io/KanbanBoard/

## What it does

- Add a task with a title and a priority (Low, Medium or High). New tasks go into To Do.
- Empty titles are ignored.
- Move a task left or right between To Do, In Progress and Done.
- Delete a task. The browser asks for confirmation first.
- Tasks are saved in the browser, so they are still there after a refresh.
- "Import sample tasks" gets 5 tasks from a public API (JSONPlaceholder). Finished ones go to Done, the rest to To Do.
- A message shows "Importing..." while loading, and an error message if the import fails.
- A search box filters the cards by title as you type. Clearing it shows all cards again.
- The task count in each column heading matches the cards you can see.
- On screens narrower than 700px the columns stack vertically.

## How to run it

1. Download or clone the repo.
2. Open `index.html` in any browser. The import button needs an internet connection.

## Files

- `index.html` - page structure (the cards are added by JavaScript)
- `style.css` - layout and styling
- `script.js` - the task data and all the behaviour

## How it works

All tasks are stored in one `tasks` array in `script.js`. A `render()` function clears the three columns and draws a card for every task that matches the search text. Every change updates the array, calls `saveTasks()` and then calls `render()` again.

`saveTasks()` turns the array into text with `JSON.stringify` and stores it in `localStorage`. When the page loads, `loadTasks()` reads it back with `JSON.parse`. If nothing is saved yet, the board starts empty.

The import uses `fetch` with `async` / `await`. A `try` / `catch` block shows an error message if the request fails.

The buttons on the cards are created by JavaScript, so there is one click listener on the whole board (event delegation).

## Progress

- Week 1: static layout with HTML and CSS Grid.
- Week 2: add, move and delete tasks with JavaScript.
- Week 3: saving with localStorage, importing from an API, and search.

## Known limits

- Clicking the import button twice adds the same 5 tasks again.
- New tasks have no due date yet.

## Next

- Let the user pick a due date.
- Add a priority filter and a "Clear board" button.