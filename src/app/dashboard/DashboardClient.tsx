"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutGrid,
  List,
  LogOut,
  Plus,
  Radio,
  Search,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { KanbanBoard } from "@/components/KanbanBoard";
import { TaskModal } from "@/components/TaskModal";
import { TaskCard } from "@/components/TaskCard";
import { Starfield } from "@/components/Starfield";
import { useTasks } from "@/hooks/useTasks";
import { useSocket } from "@/hooks/useSocket";
import type { TaskDTO, TaskStatus, Priority } from "@/lib/task-utils";
import type { SessionUser } from "@/lib/auth";

type Props = {
  user: SessionUser;
  initialTasks: TaskDTO[];
};

export function DashboardClient({ user, initialTasks }: Props) {
  const router = useRouter();
  const {
    tasks,
    loading,
    createTask,
    updateTask,
    deleteTask,
    upsertFromSocket,
    removeFromSocket,
  } = useTasks(initialTasks);

  const [view, setView] = useState<"kanban" | "list">("kanban");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskDTO | null>(null);
  const [live, setLive] = useState(false);

  useSocket(user.id, {
    onCreated: (t) => {
      upsertFromSocket(t, "created");
      setLive(true);
      setTimeout(() => setLive(false), 2000);
    },
    onUpdated: (t) => {
      upsertFromSocket(t, "updated");
      setLive(true);
      setTimeout(() => setLive(false), 2000);
    },
    onDeleted: ({ id }) => {
      removeFromSocket(id);
      setLive(true);
      setTimeout(() => setLive(false), 2000);
    },
  });

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return tasks;
    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q)
    );
  }, [tasks, search]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      done: tasks.filter((t) => t.status === "DONE").length,
      urgent: tasks.filter((t) => t.priority === "URGENT").length,
    }),
    [tasks]
  );

  const handleLogout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }, [router]);

  const handleStatusChange = useCallback(
    async (id: string, status: TaskStatus) => {
      await updateTask(id, { status });
    },
    [updateTask]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      if (!confirm("Delete this mission?")) return;
      await deleteTask(id);
    },
    [deleteTask]
  );

  const handleSave = useCallback(
    async (data: {
      title: string;
      description: string;
      priority: Priority;
      dueDate: string;
    }) => {
      if (editingTask) {
        await updateTask(editingTask.id, {
          title: data.title,
          description: data.description || null,
          priority: data.priority,
          dueDate: data.dueDate || null,
        });
      } else {
        await createTask({
          title: data.title,
          description: data.description || undefined,
          priority: data.priority,
          dueDate: data.dueDate || undefined,
        });
      }
    },
    [editingTask, createTask, updateTask]
  );

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEdit = (task: TaskDTO) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  return (
    <main className="relative min-h-dvh">
      <Starfield />
      <div className="relative mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {live && (
              <span className="flex items-center gap-1.5 rounded-full bg-orbit-mint/15 px-3 py-1 text-xs font-medium text-orbit-mint">
                <Radio className="h-3 w-3 animate-pulse" />
                Live sync
              </span>
            )}
            <span className="hidden text-sm text-slate-500 sm:inline">
              {user.name}
            </span>
            <button type="button" onClick={handleLogout} className="btn-ghost">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
          {[
            { label: "Missions", value: stats.total },
            { label: "Landed", value: stats.done },
            { label: "Urgent", value: stats.urgent },
          ].map((s) => (
            <div key={s.label} className="glass-panel px-4 py-3 text-center sm:text-left">
              <p className="font-mono text-2xl font-bold text-orbit-cyan">
                {s.value}
              </p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              className="input-orbit pl-10"
              placeholder="Search missions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <div className="flex rounded-xl border border-orbit-border p-0.5">
              <button
                type="button"
                onClick={() => setView("kanban")}
                className={`rounded-lg px-3 py-2 ${
                  view === "kanban"
                    ? "bg-orbit-cyan/15 text-orbit-cyan"
                    : "text-slate-500"
                }`}
                aria-label="Kanban view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                className={`rounded-lg px-3 py-2 ${
                  view === "list"
                    ? "bg-orbit-cyan/15 text-orbit-cyan"
                    : "text-slate-500"
                }`}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
            <button type="button" onClick={openCreate} className="btn-primary">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New mission</span>
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-slate-500">Loading missions...</p>
        ) : view === "kanban" ? (
          <KanbanBoard
            tasks={filtered}
            onEdit={openEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={openEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full py-12 text-center text-slate-500">
                No missions found. Launch your first one!
              </p>
            )}
          </div>
        )}
      </div>

      <TaskModal
        open={modalOpen}
        task={editingTask}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSave}
      />
    </main>
  );
}
