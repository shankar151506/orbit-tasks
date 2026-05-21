"use client";

import { useCallback, useState } from "react";
import type { TaskDTO } from "@/lib/task-utils";
import type { TaskStatus, Priority } from "@/lib/task-utils";

export function useTasks(initial: TaskDTO[] = []) {
  const [tasks, setTasks] = useState<TaskDTO[]>(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tasks");
      if (!res.ok) throw new Error("Failed to load tasks");
      const data = await res.json();
      setTasks(data.tasks);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error loading tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(
    async (payload: {
      title: string;
      description?: string;
      priority?: Priority;
      dueDate?: string;
    }) => {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error?.title?.[0] || "Failed to create");
      }
      const { task } = await res.json();
      setTasks((prev) => [task, ...prev]);
      return task as TaskDTO;
    },
    []
  );

  const updateTask = useCallback(
    async (
      id: string,
      payload: Partial<{
        title: string;
        description: string | null;
        status: TaskStatus;
        priority: Priority;
        dueDate: string | null;
      }>
    ) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to update");
      const { task } = await res.json();
      setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
      return task as TaskDTO;
    },
    []
  );

  const deleteTask = useCallback(async (id: string) => {
    const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete");
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const upsertFromSocket = useCallback((task: TaskDTO, type: "created" | "updated") => {
    setTasks((prev) => {
      const exists = prev.some((t) => t.id === task.id);
      if (type === "created" && !exists) return [task, ...prev];
      if (type === "updated" || exists) {
        return prev.map((t) => (t.id === task.id ? task : t));
      }
      return prev;
    });
  }, []);

  const removeFromSocket = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    upsertFromSocket,
    removeFromSocket,
    setTasks,
  };
}
