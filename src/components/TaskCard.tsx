"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  GripVertical,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import type { TaskDTO } from "@/lib/task-utils";
import { PRIORITY_CONFIG, STATUS_CONFIG } from "@/lib/task-utils";
import type { TaskStatus } from "@/lib/task-utils";

type Props = {
  task: TaskDTO;
  onEdit: (task: TaskDTO) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
};

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = STATUS_CONFIG[task.status];
  const priority = PRIORITY_CONFIG[task.priority];

  const due = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      })
    : null;

  const isOverdue =
    task.dueDate &&
    task.status !== "DONE" &&
    new Date(task.dueDate) < new Date();

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`group glass-panel p-4 shadow-sm transition hover:border-orbit-cyan/30 ${
        task.priority === "URGENT" ? "ring-1 ring-orbit-rose/30" : ""
      }`}
    >
      <div className="flex items-start gap-2">
        <GripVertical className="mt-1 h-4 w-4 shrink-0 text-orbit-border opacity-0 transition group-hover:opacity-60" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-slate-100 line-clamp-2">{task.title}</h3>
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-lg p-1 text-slate-500 hover:bg-orbit-border/50 hover:text-slate-300"
                aria-label="Task options"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-8 z-20 min-w-[140px] rounded-xl border border-orbit-border bg-orbit-panel py-1 shadow-xl">
                    <button
                      type="button"
                      onClick={() => {
                        onEdit(task);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-orbit-cyan/10"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(task.id);
                        setMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-orbit-rose hover:bg-orbit-rose/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {task.description && (
            <p className="mt-1.5 text-sm text-slate-500 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-lg px-2 py-0.5 text-xs font-medium ${status.bg} ${status.color}`}
            >
              {status.label}
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 text-xs font-medium ring-1 ${priority.ring} ${priority.color}`}
            >
              {priority.label}
            </span>
            {due && (
              <span
                className={`flex items-center gap-1 text-xs ${
                  isOverdue ? "text-orbit-rose" : "text-slate-500"
                }`}
              >
                <Calendar className="h-3 w-3" />
                {due}
              </span>
            )}
          </div>

          <div className="mt-3 flex gap-1">
            {(["TODO", "IN_PROGRESS", "DONE"] as TaskStatus[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onStatusChange(task.id, s)}
                className={`flex-1 rounded-lg py-1 text-[10px] font-medium uppercase tracking-wider transition ${
                  task.status === s
                    ? `${STATUS_CONFIG[s].bg} ${STATUS_CONFIG[s].color} ring-1 ring-current/20`
                    : "text-slate-600 hover:bg-orbit-border/30"
                }`}
              >
                {STATUS_CONFIG[s].label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
