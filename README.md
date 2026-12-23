# Kanban Board

A simple Kanban board built with HTML, CSS and JavaScript as part of my SkillMe internship project, TaskFlow.

Live demo: https://utkarshaga-098.github.io/KanbanBoard/

## What it does

- Add a task with a title and a priority (Low, Medium or High). New tasks go into To Do.
- Empty titles are ignored.
- Move a task left or right between To Do, In Progress and Done.
- Delete a task. The browser asks for confirmation first.
- The task count in each column heading always matches the number of cards.
- Priority labels have different colours (green, yellow, red).
- On screens narrower than 700px the columns stack vertically.

## How to run it

1. Download or clone the repo.
2. Open `index.html` in any browser.

## Files

- `index.html` - page structure (the cards are not written here, JavaScript adds them)
- `style.css` - layout and styling
- `script.js` - the task data and all the behaviour

## How it works

All tasks are stored in one `tasks` array in `script.js`. A `render()` function clears the three columns and draws a card for every task, so the page always matches the data. Every button changes the array first and then calls `render()` again.

The buttons on the cards are created by JavaScript, so there is one click listener on the whole board (event delegation). Each button has a `data-id` and a `data-action` attribute that tell the listener which task and which action it is.

## Progress

- Week 1: static layout with HTML and CSS Grid.
- Week 2: made it work with JavaScript (add, move, delete).

## Known limits

- Tasks are lost when the page is refreshed, because they are only kept in memory.
- New tasks have no due date yet.

## Next

- Save tasks so they stay after a refresh.
- Let the user pick a due date.