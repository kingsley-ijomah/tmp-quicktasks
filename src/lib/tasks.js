export function addTask(tasks, text) {
  const trimmed = text.trim();
  if (!trimmed) return tasks;
  return [...tasks, { id: crypto.randomUUID(), text: trimmed, done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

export function removeTaskAt(tasks, index) {
  return tasks.filter((_, i) => i !== index);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((t) => !t.done);
  if (filter === 'completed') return tasks.filter((t) => t.done);
  return tasks;
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length;
}
