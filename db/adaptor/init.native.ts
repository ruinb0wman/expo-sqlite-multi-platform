import { openDatabaseSync } from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";
import * as schema from "@/db/schema";

import type { SQLiteDatabase } from "expo-sqlite";
import type { ExpoSQLiteDatabase } from "drizzle-orm/expo-sqlite";

export type OrmType = ExpoSQLiteDatabase<typeof schema> & { $client: SQLiteDatabase };
export type SqliteType = SQLiteDatabase;

let orm: OrmType;
let sqlite: SqliteType;

export function initDB() {
  if (orm && sqlite) return { orm, sqlite };
  const DATABASE_NAME = 'exp';
  sqlite = openDatabaseSync(DATABASE_NAME);
  orm = drizzle(sqlite, { schema });
  return { orm: orm, sqlite };
}
