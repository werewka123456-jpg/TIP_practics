const PRIORITY_LABELS = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export default function TaskList({ tasks, categories, disabled, onEdit, onToggle, onDelete }) {
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  if (tasks.length === 0) {
    return <p>По выбранным условиям задач нет.</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <div>
            <strong>{task.title}</strong>
          </div>
          <div>
            Статус: {task.completed ? 'Выполнена' : 'В работе'} · Приоритет:{' '}
            {PRIORITY_LABELS[task.priority] ?? task.priority} · Категория:{' '}
            {categoryMap.get(task.categoryId) ?? '—'}
          </div>
          <div className="actions">
            <button type="button" onClick={() => onToggle(task)} disabled={disabled}>
              {task.completed ? 'Вернуть в работу' : 'Завершить'}
            </button>
            <button type="button" onClick={() => onEdit(task)} disabled={disabled}>
              Редактировать
            </button>
            <button type="button" onClick={() => onDelete(task)} disabled={disabled}>
              Удалить
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}