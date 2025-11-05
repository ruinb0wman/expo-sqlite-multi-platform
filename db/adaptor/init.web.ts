import { drizzle as drizzleProxy } from "drizzle-orm/sqlite-proxy";
import * as schema from "@/db/schema";
import type { SqliteRemoteDatabase } from "drizzle-orm/sqlite-proxy";

export type OrmType = SqliteRemoteDatabase<typeof schema>;

let orm: SqliteRemoteDatabase<typeof schema>;

export function initDB() {
  if (orm) return { orm };
  orm = drizzleProxy(async (...args) => {
    try {
      //@ts-ignore
      const result = await window.exp.sql(...args);
      return { rows: result };
    } catch (e: any) {
      console.error('Error from sqlite proxy server: ', e.response?.data || e);
      return { rows: [] };
    }
  }, {
    schema,
  });
  return { orm };
}
