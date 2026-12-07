import { ApiError } from './errors.js';

export function parsePositiveId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) {
    return null;
  }
  const value = Number(raw);
  if (!Number.isSafeInteger(value)) {
    return null;
  }
  return value;
}

export function parseFilters(searchParams) {
  const allowedKeys = new Set(['completed', 'priority', 'categoryId', 'q']);
  const seenKeys = new Set();

  for (const key of searchParams.keys()) {
    if (!allowedKeys.has(key)) {
      throw new ApiError(400, 'INVALID_QUERY', `Неизвестный параметр: ${key}`);
    }
    if (seenKeys.has(key)) {
      throw new ApiError(400, 'INVALID_QUERY', `Повторяющийся параметр: ${key}`);
    }
    seenKeys.add(key);
  }

  const filters = {
    completed: null,
    priority: null,
    categoryId: null,
    q: '',
  };

  if (searchParams.has('completed')) {
    const raw = searchParams.get('completed');
    if (raw === 'true') {
      filters.completed = true;
    } else if (raw === 'false') {
      filters.completed = false;
    } else {
      throw new ApiError(400, 'INVALID_QUERY', 'Некорректный статус.');
    }
  }

  if (searchParams.has('priority')) {
    const raw = searchParams.get('priority');
    if (['low', 'medium', 'high'].includes(raw)) {
      filters.priority = raw;
    } else {
      throw new ApiError(400, 'INVALID_QUERY', 'Некорректный приоритет.');
    }
  }

  if (searchParams.has('categoryId')) {
    const raw = searchParams.get('categoryId');
    // Для categoryId разрешаем только положительные целые без ведущих нулей
    if (/^[1-9]\d*$/.test(raw)) {
      const value = Number(raw);
      if (Number.isSafeInteger(value)) {
        filters.categoryId = value;
      } else {
        throw new ApiError(400, 'INVALID_QUERY', 'Некорректная категория.');
      }
    } else {
      throw new ApiError(400, 'INVALID_QUERY', 'Некорректная категория.');
    }
  }

  if (searchParams.has('q')) {
    const raw = searchParams.get('q');
    const trimmed = raw.trim();
    if (trimmed.length > 100) {
      throw new ApiError(400, 'INVALID_QUERY', 'Поисковый запрос слишком длинный.');
    }
    filters.q = trimmed;
  }

  return filters;
}