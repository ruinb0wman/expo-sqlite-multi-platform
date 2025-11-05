import { initDB, tasks } from "@/db";
import { eq } from "drizzle-orm";

const { orm } = initDB();

export function getAllTasks() {
  return orm.select().from(tasks);
}

export function getTask(id: number) {
  return orm.select().from(tasks).where(eq(tasks.id, id));
}

export function insertTask(task: typeof tasks.$inferInsert) {
  return orm.insert(tasks).values(task);
}

export function updateTask(task: typeof tasks.$inferSelect) {
  return orm.update(tasks).set(task).where(eq(tasks.id, task.id));
}
