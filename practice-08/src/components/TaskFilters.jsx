export default function TaskFilters({ filters, categories, onChange, disabled }) {
  const update = (field, value) => onChange({ ...filters, [field]: value });
  const reset = () => onChange({ q: '', completed: '', priority: '', categoryId: '' });

  return (
    <section aria-label="Фильтры">
      <h2>Фильтры</h2>

      <label htmlFor="filter-q">Поиск по названию</label>
      <input
        id="filter-q"
        type="search"
        value={filters.q}
        onChange={(e) => update('q', e.target.value)}
        disabled={disabled}
      />

      <label htmlFor="filter-completed">Статус</label>
      <select
        id="filter-completed"
        value={filters.completed}
        onChange={(e) => update('completed', e.target.value)}
        disabled={disabled}
      >
        <option value="">Все</option>
        <option value="false">В работе</option>
        <option value="true">Выполненные</option>
      </select>

      <label htmlFor="filter-priority">Приоритет</label>
      <select
        id="filter-priority"
        value={filters.priority}
        onChange={(e) => update('priority', e.target.value)}
        disabled={disabled}
      >
        <option value="">Все</option>
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>

      <label htmlFor="filter-category">Категория</label>
      <select
        id="filter-category"
        value={filters.categoryId}
        onChange={(e) => update('categoryId', e.target.value)}
        disabled={disabled}
      >
        <option value="">Все</option>
        {categories.map((c) => (
          <option key={c.id} value={String(c.id)}>
            {c.name}
          </option>
        ))}
      </select>

      <div className="actions" style={{ marginTop: '12px' }}>
        <button type="button" onClick={reset} disabled={disabled}>
          Сбросить фильтры
        </button>
      </div>
    </section>
  );
}