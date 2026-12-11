export const STORAGE_KEY = 'quicktasks.tasks';

function isTask(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.id === 'string' &&
    typeof value.text === 'string' &&
    typeof value.done === 'boolean'
  );
}

export function loadTasks(storage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isTask) : [];
  } catch {
    return [];
  }
}

export function saveTasks(storage, tasks) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Storage can be full or blocked (e.g. private mode); keep the app working in memory.
  }
}

// Reading window.localStorage itself throws when site data is blocked.
export function browserStorage() {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}
