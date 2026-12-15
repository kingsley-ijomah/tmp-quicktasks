import { useEffect, useState } from 'react';
import {
  addTask,
  toggleTask,
  removeTaskAt,
  filterTasks,
  countRemaining,
  clearCompleted,
} from './lib/tasks.js';
import { browserStorage, loadTasks, saveTasks } from './lib/storage.js';

const FILTERS = ['all', 'active', 'completed'];

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks(browserStorage()));
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    saveTasks(browserStorage(), tasks);
  }, [tasks]);

  const visible = filterTasks(tasks, filter);
  const remaining = countRemaining(tasks);
  const hasCompleted = remaining < tasks.length;

  function handleSubmit(e) {
    e.preventDefault();
    setTasks(addTask(tasks, text));
    setText('');
  }

  return (
    <main className="app">
      <h1>QuickTasks</h1>

      <form onSubmit={handleSubmit} className="add-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={f === filter ? 'active' : ''}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="task-list">
        {visible.map((task, index) => (
          <li key={task.id} className={task.done ? 'done' : ''}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => setTasks(toggleTask(tasks, task.id))}
              />
              <span>{task.text}</span>
            </label>
            <button
              className="delete"
              aria-label={`Delete ${task.text}`}
              onClick={() => setTasks(removeTaskAt(tasks, index))}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      {visible.length === 0 && <p className="empty">Nothing here yet.</p>}

      <footer>
        <span>
          {remaining} {remaining === 1 ? 'task' : 'tasks'} left
        </span>
        {hasCompleted && (
          <button className="clear-completed" onClick={() => setTasks(clearCompleted(tasks))}>
            Clear completed
          </button>
        )}
      </footer>
    </main>
  );
}
