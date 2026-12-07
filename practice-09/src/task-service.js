export function selectTasks(tasks, filters) {
  const { completed, priority, categoryId, q } = filters;
  const searchLower = q ? q.toLocaleLowerCase('ru-RU') : '';

  return tasks.filter(task => {
    if (completed !== null && task.completed !== completed) {
      return false;
    }
    if (priority !== null && task.priority !== priority) {
      return false;
    }
    if (categoryId !== null && task.categoryId !== categoryId) {
      return false;
    }
    if (searchLower && !task.title.toLocaleLowerCase('ru-RU').includes(searchLower)) {
      return false;
    }
    return true;
  });
}

// Поиск по полю id, не по индексу. Возвращает задачу или null.
export function findTask(tasks, id) {
  const found = tasks.find(task => task.id === id);
  return found || null;
}