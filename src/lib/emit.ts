import type { TaskDTO } from "./task-utils";

declare global {
  // eslint-disable-next-line no-var
  var io: import("socket.io").Server | undefined;
}

export function emitToUser(userId: string, event: string, data: unknown) {
  if (global.io) {
    global.io.to(`user:${userId}`).emit(event, data);
  }
}

export function emitTaskCreated(userId: string, task: TaskDTO) {
  emitToUser(userId, "task:created", task);
}

export function emitTaskUpdated(userId: string, task: TaskDTO) {
  emitToUser(userId, "task:updated", task);
}

export function emitTaskDeleted(userId: string, id: string) {
  emitToUser(userId, "task:deleted", { id });
}
