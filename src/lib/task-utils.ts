export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export const STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; color: string; bg: string }
> = {
  TODO: { label: "Orbit", color: "text-orbit-cyan", bg: "bg-orbit-cyan/15" },
  IN_PROGRESS: {
    label: "Launch",
    color: "text-orbit-amber",
    bg: "bg-orbit-amber/15",
  },
  DONE: { label: "Landed", color: "text-orbit-mint", bg: "bg-orbit-mint/15" },
};

export const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; color: string; ring: string }
> = {
  LOW: { label: "Low", color: "text-slate-400", ring: "ring-slate-500/30" },
  MEDIUM: {
    label: "Medium",
    color: "text-orbit-violet",
    ring: "ring-orbit-violet/40",
  },
  HIGH: {
    label: "High",
    color: "text-orbit-amber",
    ring: "ring-orbit-amber/40",
  },
  URGENT: {
    label: "Urgent",
    color: "text-orbit-rose",
    ring: "ring-orbit-rose/50",
  },
};

export type TaskDTO = {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: Priority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
};

export function serializeTask(task: {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}): TaskDTO {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status as TaskStatus,
    priority: task.priority as Priority,
    dueDate: task.dueDate?.toISOString() ?? null,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}
