import { createApiClient } from './api-client.js';
import { createTaskApi } from './task-api.js';

async function run() {
  const client = createApiClient({ baseUrl: 'http://127.0.0.1:5505/api' });
  const api = createTaskApi(client);

  // 1. 
  try {
    const result = await api.getTasks({ completed: false, priority: "high" });
    console.log("Полученные ID:", result.tasks.map(t => t.id));
    console.log("meta.total:", result.meta.total);
  } catch (error) {
    console.error("Ошибка при получении списка:", error.message);
  }

  console.log("\n--- Проверка обработки ошибки 404 ---");

  // 2. вызов getTaskById(999) и обработка ошибки
  try {
    await api.getTaskById(999);
    console.log("Задача найдена (этого не должно быть)");
  } catch (error) {
    // Выводим kind и status, как требуется в задании
    console.log("Ожидаемая ошибка перехвачена!");
    console.log("kind:", error.kind);
    console.log("status:", error.status);
  }
}

run();