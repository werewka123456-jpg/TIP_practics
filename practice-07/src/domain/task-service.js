const PRIORITIES = ['low', 'medium', 'high'];

export function validateTaskDraft(draft, categories) {
  const errors = {};

  const rawTitle = draft?.title;
  if (typeof rawTitle !== 'string') {
    errors.title = 'Название должно быть строкой.';
  } else {
    const title = rawTitle.trim();
    if (title.length === 0) {
      errors.title = 'Название не может быть пустым.';
    } else if (title.length > 100) {
      errors.title = 'Название не должно превышать 100 символов.';
    }
  }

  const priority = draft?.priority;
  if (!PRIORITIES.includes(priority)) {
    errors.priority = 'Некорректный приоритет.';
  }

  const rawCategory = draft?.categoryId;
  let categoryId = NaN;
  if (typeof rawCategory === 'number') {
    categoryId = rawCategory;
  } else if (typeof rawCategory === 'string' && rawCategory.trim() !== '') {
    if (/^\d+$/.test(rawCategory.trim())) {
      categoryId = Number(rawCategory.trim());
    }
  }
  const categoryExists = categories.some(c => c.id === categoryId);
  if (!categoryExists) {
    errors.categoryId = 'Выберите существующую категорию.';
  }

  const valid = Object.keys(errors).length === 0;
  const value = valid
    ? {
        title: rawTitle.trim(),
        priority,
        categoryId,
      }
    : undefined;

  return { valid, value, errors };
}

export function selectTasks(tasks, filters) {
  const q = typeof filters?.q === 'string' ? filters.q.trim().toLowerCase() : '';
  const { completed, priority, categoryId } = filters ?? {};

  return tasks.filter(task => {
    if (q && !task.title.toLowerCase().includes(q)) return false;

    if (completed === 'true' && task.completed !== true) return false;
    if (completed === 'false' && task.completed !== false) return false;

    if (priority && task.priority !== priority) return false;

    if (categoryId !== '' && categoryId !== undefined && categoryId !== null) {
      if (String(task.categoryId) !== String(categoryId)) return false;
    }

    return true;
  });
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  return { total, completed, active: total - completed };
}

export function addTask(tasks, value, id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Некорректный id задачи.');
  }
  if (tasks.some(t => t.id === id)) {
    throw new Error(`id ${id} уже занят.`);
  }
  const newTask = {
    id,
    title: value.title,
    completed: false,
    priority: value.priority,
    categoryId: value.categoryId,
  };
  return [...tasks, newTask];
}

export function updateTask(tasks, id, value) {
  let changed = false;
  const next = tasks.map(task => {
    if (task.id !== id) return task;
    changed = true;
    return {
      ...task,
      title: value.title,
      priority: value.priority,
      categoryId: value.categoryId,
    };
  });
  return changed ? next : tasks;
}

export function toggleTask(tasks, id) {
  let changed = false;
  const next = tasks.map(task => {
    if (task.id !== id) return task;
    changed = true;
    return { ...task, completed: !task.completed };
  });
  return changed ? next : tasks;
}

export function removeTask(tasks, id) {
  const next = tasks.filter(task => task.id !== id);
  return next.length === tasks.length ? tasks : next;
}