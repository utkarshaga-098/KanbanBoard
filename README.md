# Kanban Board

A simple Kanban board built with HTML, CSS and JavaScript as part of my SkillMe internship project, TaskFlow.

Live demo: https://utkarshaga-098.github.io/KanbanBoard/

![Screenshot of the board](screenshot.png)

## Features

- Add a task with a title and a priority (Low, Medium or High). New tasks go into To Do. Empty titles are ignored.
- Drag a card with the mouse and drop it in another column. The column lights up while you drag over it.
- Move a task with the arrow buttons too, so the board works with only a keyboard.
- Delete a task (the browser asks first).
- Tasks are saved in the browser, so they are still there after a refresh.
- "Import sample tasks" gets 5 tasks from a public API (JSONPlaceholder), with a loading message and an error message.
- A search box filters the cards by title as you type.
- Column counts always match the visible cards.
- Works on a phone-sized screen (checked at 375px). The columns stack and the header wraps.

## How to run it

1. Download or clone the repo.
2. Open `index.html` in any browser. The import button needs an internet connection.

## Files

- `index.html` - page structure
- `style.css` - layout and styling
- `script.js` - the task data and all the behaviour

## How it works

All tasks are in one `tasks` array in `script.js`. `render()` redraws the three columns from that array. Every change (add, move, delete, drag, import) updates the array, saves it to `localStorage` and calls `render()` again.

For drag and drop, each card has `draggable="true"`. On `dragstart` the task id is stored, the columns allow dropping in `dragover`, and on `drop` the task's status is changed to the column it landed in.

Native drag and drop doesn't work on most phones, so the arrow buttons are still there for touch and keyboard users.

## Progress

- Week 1: static layout with HTML and CSS Grid.
- Week 2: add, move and delete tasks with JavaScript.
- Week 3: localStorage, API import and search.
- Week 4: drag and drop, keyboard focus styles, phone layout and deployment.

## Known limits

- Clicking the import button twice adds the same 5 tasks again.
- New tasks have no due date yet.
- Priority can't be changed after a task is added.

## Next

- Due dates, with a warning colour when one has passed.
- A progress bar showing how many tasks are Done.