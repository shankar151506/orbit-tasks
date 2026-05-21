import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { emitTaskDeleted, emitTaskUpdated } from "@/lib/emit";
import { serializeTask } from "@/lib/task-utils";
import { taskUpdateSchema } from "@/lib/validations";

type Params = { params: { id: string } };

async function getOwnedTask(id: string, userId: string) {
  return prisma.task.findFirst({ where: { id, userId } });
}

export async function PATCH(request: Request, { params }: Params) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = params;
  const existing = await getOwnedTask(id, user.id);
  if (!existing) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = taskUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { title, description, status, priority, dueDate } = parsed.data;
    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status }),
        ...(priority !== undefined && { priority }),
        ...(dueDate !== undefined && {
          dueDate: dueDate ? new Date(dueDate) : null,
        }),
      },
    });

    const dto = serializeTask(task);
    emitTaskUpdated(user.id, dto);
    return NextResponse.json({ task: dto });
  } catch {
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getSession();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = params;
  const existing = await getOwnedTask(id, user.id);
  if (!existing) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  await prisma.task.delete({ where: { id } });
  emitTaskDeleted(user.id, id);
  return NextResponse.json({ ok: true });
}
