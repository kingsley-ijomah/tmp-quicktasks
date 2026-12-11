# QuickTasks

A tiny to-do list built with React + Vite. No backend, no database: tasks live in memory.

## Getting started

```bash
npm install
npm run dev     # start the dev server
npm test        # run unit tests (Vitest)
npm run build   # production build
```

Task logic lives in `src/lib/tasks.js` (pure functions, unit tested). The UI is in `src/App.jsx`.

---

## Backlog

Work through these one at a time. Each item should land as its own branch / pull request, with a test where it makes sense.

### 🐛 Bugs

#### BUG-1: "tasks left" counter is wrong
**Steps:** Add three tasks. Tick one as done.
**Expected:** Footer says "2 tasks left".
**Actual:** Footer says "1 task left". It seems to count completed tasks instead of remaining ones.

#### BUG-2: Empty tasks can be added
**Steps:** Leave the input empty (or type only spaces) and press **Add**.
**Expected:** Nothing is added.
**Actual:** A blank task appears in the list. Leading/trailing spaces on normal tasks are also kept.

#### BUG-3: Deleting a task while filtered removes the wrong task
**Steps:** Add tasks "A", "B", "C". Tick "B". Switch to the **completed** filter and delete "B".
**Expected:** "B" is removed.
**Actual:** "A" is removed instead, and "B" is still there.

### ✨ Features

#### FEAT-1: Remember tasks between visits
Tasks disappear on page refresh. Save them to `localStorage` and load them on startup.
**Done when:** adding/ticking/deleting a task and refreshing the page shows the same list.

#### FEAT-2: Clear completed
Add a **Clear completed** button in the footer that removes every done task. Hide it when there are no completed tasks.

#### FEAT-3: Edit a task
Double-clicking a task's text turns it into an input. **Enter** saves, **Escape** cancels. Saving an empty value deletes the task.
