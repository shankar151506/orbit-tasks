"use client";

import { AnimatePresence } from "framer-motion";
import { Rocket, Satellite, CheckCircle2 } from "lucide-react";
import type { TaskDTO } from "@/lib/task-utils";
import { STATUS_CONFIG } from "@/lib/task-utils";
import type { TaskStatus } from "@/lib/task-utils";
import { TaskCard } from "./TaskCard";

const COLUMNS: {
  status: TaskStatus;
  icon: typeof Rocket;
}[] = [
  { status: "TODO", icon: Satellite },
  { status: "IN_PROGRESS", icon: Rocket },
  { status: "DONE", icon: CheckCircle2 },
];

type Props = {
  tasks: TaskDTO[];
  onEdit: (task: TaskDTO) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
};

export function KanbanBoard({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
}: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-6">
      {COLUMNS.map(({ status, icon: Icon }) => {
        const columnTasks = tasks.filter((t) => t.status === status);
        const config = STATUS_CONFIG[status];

        return (
          <section key={status} className="flex min-h-[200px] flex-col">
            <header
              className={`mb-3 flex items-center gap-2 rounded-xl px-3 py-2 ${config.bg}`}
            >
              <Icon className={`h-4 w-4 ${config.color}`} />
              <h2 className={`text-sm font-semibold ${config.color}`}>
                {config.label}
              </h2>
              <span className="ml-auto font-mono text-xs text-slate-500">
                {columnTasks.length}
              </span>
            </header>
            <div className="flex flex-1 flex-col gap-3">
              <AnimatePresence mode="popLayout">
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                  />
                ))}
              </AnimatePresence>
              {columnTasks.length === 0 && (
                <p className="rounded-xl border border-dashed border-orbit-border/50 py-8 text-center text-xs text-slate-600">
                  No missions here
                </p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
