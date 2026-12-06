export default function TaskStats({ stats }) {
  return (
    <section aria-label="Статистика задач">
      <h2>Статистика</h2>
      <p>
        Всего: <strong>{stats.total}</strong> · Выполнено:{' '}
        <strong>{stats.completed}</strong> · В работе:{' '}
        <strong>{stats.active}</strong>
      </p>
    </section>
  );
}