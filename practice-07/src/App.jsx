import { useState } from 'react';
import { tasks as initialTasks, categories } from './data.js';
import { createInitialFilters } from './variant.js';
import {
  selectTasks,
  getTaskStats,
  addTask,
  updateTask,
  toggleTask,
  removeTask,
} from './domain/task-service.js';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';

export default function App() {
  const [tasks, setTasks] = useState(() =>
    initialTasks.map(task => ({ ...task }))
  );
  const [filters, setFilters] = useState(createInitialFilters);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const visibleTasks = selectTasks(tasks, filters);
  const stats = getTaskStats(tasks);
  const editingTask = editingId != null
    ? tasks.find(t => t.id === editingId) ?? null
    : null;

  const handleCreate = value => {
    setTasks(previous => {
      const maxId = previous.reduce((max, t) => (t.id > max ? t.id : max), 0);
      const nextId = maxId + 1;
      return addTask(previous, value, nextId);
    });
    setMessage('Задача создана.');
    return true;
  };

  const handleUpdate = value => {
    if (editingId == null) return false;
    const exists = tasks.some(t => t.id === editingId);
    if (!exists) {
      setEditingId(null);
      return false;
    }
    setTasks(previous => updateTask(previous, editingId, value));
    setEditingId(null);
    setMessage('Задача обновлена.');
    return true;
  };

  const handleSave = value => {
    return editingTask ? handleUpdate(value) : handleCreate(value);
  };

  const handleCancel = () => {
    setEditingId(null);
    setMessage('Редактирование отменено.');
  };

  const handleToggle = id => {
    setTasks(previous => toggleTask(previous, id));
    setMessage('Статус задачи изменён.');
  };

  const handleEdit = id => {
    setEditingId(id);
    setMessage('');
  };

  const handleDelete = id => {
    const confirmed = window.confirm('Удалить задачу?');
    if (!confirmed) return;
    setTasks(previous => removeTask(previous, id));
    if (editingId === id) setEditingId(null);
    setMessage('Задача удалена.');
  };

  return (
    <main>
      <h1>Задачи на React</h1>
      <p>ПР7: данные в памяти. Обновление страницы восстанавливает исходный набор.</p>

      {message && <p role="status">{message}</p>}

      <TaskStats stats={stats} />
      <TaskFilters
        filters={filters}
        categories={categories}
        onChange={setFilters}
      />
      <TaskForm
        key={editingId ?? 'new'}
        categories={categories}
        initialTask={editingTask}
        onSave={handleSave}
        onCancel={handleCancel}
      />
      <TaskList
        tasks={visibleTasks}
        categories={categories}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  );
}