import { useState, useEffect, useRef, useCallback } from 'react';

export function useTaskData({ api, filters }) {
  const { q, completed, priority, categoryId } = filters;

  const [snapshot, setSnapshot] = useState({ tasks: [], categories: [], meta: { total: 0 } });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [mutationError, setMutationError] = useState(null);
  const [pending, setPending] = useState(false);
  const [revision, setRevision] = useState(0);

  const isMountedRef = useRef(true);
  const mutationRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => { isMountedRef.current = false; };
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    setStatus('loading');
    setError(null);

    // --- ВРЕМЕННЫЕ ЛОГИ ДЛЯ КР (Задание 2) ---
    console.log('1. Начало загрузки:', true, snapshot.tasks.length);

    async function load() {
      try {
        const data = await api.loadInitialData({ q, completed, priority, categoryId }, { signal: controller.signal });
        if (active) {
          setSnapshot(data);
          setStatus('ready');
          
          // --- ВРЕМЕННЫЕ ЛОГИ ДЛЯ КР (Задание 2) ---
          console.log('2. Данные получены:', false, data.tasks.length);
        }
      } catch (err) {
        if (active && !controller.signal.aborted) {
          setStatus('error');
          setError(err);
        }
      }
    }
    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [api, q, completed, priority, categoryId, revision]);

  const refresh = useCallback(() => setRevision(prev => prev + 1), []);

  const mutate = useCallback(async (operation) => {
    if (!isMountedRef.current || mutationRef.current) return false;
    const controller = new AbortController();
    mutationRef.current = controller;
    setPending(true);
    setMutationError(null);

    try {
      await operation({ signal: controller.signal });
      if (!isMountedRef.current) return false;
      setRevision(prev => prev + 1);
      return true;
    } catch (err) {
      if (!isMountedRef.current) return false;
      if (err.name === 'AbortError' || err.kind === 'aborted') return false;
      setMutationError(err);
      return false;
    } finally {
      setPending(false);
      if (mutationRef.current === controller) mutationRef.current = null;
    }
  }, []);

  const saveTask = useCallback((id, value) => mutate(opts => id === null ? api.createTask(value, opts) : api.updateTask(id, value, opts)), [api, mutate]);
  const toggleTask = useCallback((task) => mutate(opts => api.setTaskCompleted(task.id, !task.completed, opts)), [api, mutate]);
  const deleteTask = useCallback((id) => mutate(opts => api.deleteTask(id, opts)), [api, mutate]);
  const resetData = useCallback(() => mutate(opts => api.resetDemoData(opts)), [api, mutate]);

  return { snapshot, status, error, mutationError, pending, refresh, saveTask, toggleTask, deleteTask, resetData };
}