import { describe, it, expect } from 'vitest';
import { addTask, toggleTask, filterTasks, countRemaining } from './tasks.js';

describe('tasks', () => {
  it('adds a task to the end of the list', () => {
    const tasks = addTask([], 'Buy milk');
    expect(tasks).toHaveLength(1);
    expect(tasks[0]).toMatchObject({ text: 'Buy milk', done: false });
  });

  it('ignores empty or whitespace-only text', () => {
    const tasks = addTask([], 'Buy milk');
    expect(addTask(tasks, '')).toEqual(tasks);
    expect(addTask(tasks, '   ')).toEqual(tasks);
    expect(addTask(tasks, '\t\n ')).toEqual(tasks);
  });

  it('trims leading and trailing spaces from task text', () => {
    const [task] = addTask([], '  Buy milk  ');
    expect(task.text).toBe('Buy milk');
  });

  it('toggles a task by id', () => {
    const [task] = addTask([], 'Walk dog');
    const [toggled] = toggleTask([task], task.id);
    expect(toggled.done).toBe(true);
  });

  it('filters active and completed tasks', () => {
    let tasks = addTask(addTask([], 'A'), 'B');
    tasks = toggleTask(tasks, tasks[0].id);
    expect(filterTasks(tasks, 'active').map((t) => t.text)).toEqual(['B']);
    expect(filterTasks(tasks, 'completed').map((t) => t.text)).toEqual(['A']);
    expect(filterTasks(tasks, 'all')).toHaveLength(2);
  });

  it('counts remaining (not done) tasks', () => {
    let tasks = addTask(addTask(addTask([], 'A'), 'B'), 'C');
    expect(countRemaining(tasks)).toBe(3);
    tasks = toggleTask(tasks, tasks[0].id);
    expect(countRemaining(tasks)).toBe(2);
  });

  it('counts zero remaining for an empty list or when all are done', () => {
    expect(countRemaining([])).toBe(0);
    let tasks = addTask(addTask([], 'A'), 'B');
    tasks = toggleTask(toggleTask(tasks, tasks[0].id), tasks[1].id);
    expect(countRemaining(tasks)).toBe(0);
  });
});
