import { Stack } from "expo-router";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import migrations from "@/drizzle/migrations";
import { initDB } from "@/db";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";


export default function RootLayout() {
  const { orm, sqlite } = initDB();

  if (sqlite) {
    const { success, error } = useMigrations(orm, migrations);
    sqlite && useDrizzleStudio(sqlite);

    // useEffect(() => {
    //   if (success) {
    //     addDummyData(orm);
    //   }
    // }, [success])
  }

  return (
    <Stack />
  );
}
