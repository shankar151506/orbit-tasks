import type { TaskDTO } from "./task-utils";

export type SocketEvents = {
  "task:created": TaskDTO;
  "task:updated": TaskDTO;
  "task:deleted": { id: string };
};

export function getSocketUrl() {
  if (typeof window === "undefined") return "";
  const { protocol, hostname } = window.location;
  return `${protocol}//${hostname}:3000`;
}
