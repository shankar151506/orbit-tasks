"use client";

import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import type { SocketEvents } from "@/lib/socket";

export function useSocket(
  userId: string | undefined,
  handlers: {
    onCreated?: (task: SocketEvents["task:created"]) => void;
    onUpdated?: (task: SocketEvents["task:updated"]) => void;
    onDeleted?: (data: SocketEvents["task:deleted"]) => void;
  }
) {
  const socketRef = useRef<Socket | null>(null);
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  useEffect(() => {
    if (!userId) return;

    const socket = io({
      path: "/api/socketio",
      transports: ["websocket"],
      upgrade: false,
    });
    socketRef.current = socket;

    socket.on("connect", () => socket.emit("join", userId));
    socket.on("task:created", (t) => handlersRef.current.onCreated?.(t));
    socket.on("task:updated", (t) => handlersRef.current.onUpdated?.(t));
    socket.on("task:deleted", (d) => handlersRef.current.onDeleted?.(d));

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [userId]);
}
