import { describe, it, expect } from 'vitest';
import { loadTasks, saveTasks, STORAGE_KEY } from './storage.js';
import { addTask, toggleTask, removeTaskAt } from './tasks.js';

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value);
    },
    data,
  };
}

const throwingStorage = {
  getItem() {
    throw new Error('blocked');
  },
  setItem() {
    throw new Error('quota exceeded');
  },
};

describe('storage', () => {
  it('returns an empty list when nothing is saved', () => {
    expect(loadTasks(memoryStorage())).toEqual([]);
  });

  it('round-trips tasks, keeping ids, text and done state', () => {
    const storage = memoryStorage();
    let tasks = addTask(addTask(addTask([], 'A'), 'B'), 'C');
    tasks = toggleTask(tasks, tasks[1].id);
    tasks = removeTaskAt(tasks, 0);

    saveTasks(storage, tasks);

    expect(loadTasks(storage)).toEqual(tasks);
  });

  it('overwrites the previous save', () => {
    const storage = memoryStorage();
    const tasks = addTask([], 'A');
    saveTasks(storage, tasks);
    saveTasks(storage, []);
    expect(loadTasks(storage)).toEqual([]);
  });

  it('returns an empty list for corrupt or non-array data', () => {
    expect(loadTasks(memoryStorage({ [STORAGE_KEY]: '{not json' }))).toEqual([]);
    expect(loadTasks(memoryStorage({ [STORAGE_KEY]: '{"a":1}' }))).toEqual([]);
    expect(loadTasks(memoryStorage({ [STORAGE_KEY]: 'null' }))).toEqual([]);
  });

  it('drops entries that are not valid tasks', () => {
    const good = { id: '1', text: 'Keep me', done: true };
    const saved = JSON.stringify([
      good,
      null,
      'text',
      { id: '2', text: 'no done flag' },
      { text: 'no id', done: false },
      { id: '3', text: 42, done: false },
    ]);
    expect(loadTasks(memoryStorage({ [STORAGE_KEY]: saved }))).toEqual([good]);
  });

  it('does not throw when storage is missing or throws', () => {
    expect(loadTasks(undefined)).toEqual([]);
    expect(loadTasks(throwingStorage)).toEqual([]);
    expect(() => saveTasks(undefined, [])).not.toThrow();
    expect(() => saveTasks(throwingStorage, [])).not.toThrow();
  });
});
