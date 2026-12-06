import { validateTaskDraft } from "./form-validation.js";

const tasks = [];
const draft1 = { id: "20", title: "  Изучить localStorage  ", priority: "high" };
const draft2 = { id: "20", title: "   ", priority: "high" };

console.log("Вызов 1:", validateTaskDraft(draft1, tasks));
console.log("Вызов 2:", validateTaskDraft(draft2, tasks));