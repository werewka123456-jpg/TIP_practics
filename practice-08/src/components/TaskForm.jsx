import { useState } from 'react';
import { validateTaskDraft } from '../form-validation.js';

export default function TaskForm({ categories, initialTask = null, onSave, onCancel, disabled }) {
  const [draft, setDraft] = useState(() => {
    if (initialTask) {
      return {
        title: initialTask.title,
        priority: initialTask.priority,
        categoryId: String(initialTask.categoryId),
      };
    }
    return {
      title: '',
      priority: 'medium',
      categoryId: categories[0] ? String(categories[0].id) : '',
    };
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const update = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (saving) return; // Защита от двойного нажатия

    setMessage('');
    const result = validateTaskDraft(draft, categories);
    if (!result.valid) {
      setErrors(result.errors);
      setMessage('Проверьте поля формы.');
      return;
    }
    setErrors({});
    setSaving(true);

    try {
      const accepted = await onSave(result.value);
      if (accepted) {
        setMessage(initialTask ? 'Задача обновлена.' : 'Задача создана.');
        if (!initialTask) {
          setDraft({
            title: '',
            priority: 'medium',
            categoryId: categories[0] ? String(categories[0].id) : '',
          });
        }
      } else {
        setMessage('Не удалось сохранить задачу.');
      }
    } catch (err) {
      setMessage('Ошибка: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const isDisabled = disabled || saving;

  return (
    <section aria-label="Форма задачи">
      <h2>{initialTask ? 'Редактирование задачи' : 'Новая задача'}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="task-title">Название</label>
        <input
          id="task-title"
          type="text"
          value={draft.title}
          onChange={(e) => update('title', e.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'task-title-error' : undefined}
          disabled={isDisabled}
        />
        {errors.title && (
          <p id="task-title-error" className="error">
            {errors.title}
          </p>
        )}

        <label htmlFor="task-priority">Приоритет</label>
        <select
          id="task-priority"
          value={draft.priority}
          onChange={(e) => update('priority', e.target.value)}
          aria-invalid={Boolean(errors.priority)}
          aria-describedby={errors.priority ? 'task-priority-error' : undefined}
          disabled={isDisabled}
        >
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
        {errors.priority && (
          <p id="task-priority-error" className="error">
            {errors.priority}
          </p>
        )}

        <label htmlFor="task-category">Категория</label>
        <select
          id="task-category"
          value={draft.categoryId}
          onChange={(e) => update('categoryId', e.target.value)}
          aria-invalid={Boolean(errors.categoryId)}
          aria-describedby={errors.categoryId ? 'task-category-error' : undefined}
          disabled={isDisabled}
        >
          {categories.map((c) => (
            <option key={c.id} value={String(c.id)}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p id="task-category-error" className="error">
            {errors.categoryId}
          </p>
        )}

        <div className="actions">
          <button type="submit" disabled={isDisabled}>
            {initialTask ? 'Сохранить' : 'Создать'}
          </button>
          {initialTask && (
            <button type="button" onClick={onCancel} disabled={isDisabled}>
              Отмена
            </button>
          )}
        </div>

        {message && <p role="status">{message}</p>}
      </form>
    </section>
  );
}