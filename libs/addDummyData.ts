// import { OrmType } from "@/db/adaptor/init";
// import { lists, tasks } from "@/db/schema";
// import AsyncStorage from "expo-sqlite/kv-store";
//
// export async function addDummyData(db: OrmType) {
//   // const value = AsyncStorage.getItemSync('dbInitialized');
//   if (value) return;
//
//   console.log('Inserting lists');
//
//   await db.insert(lists).values([{ name: 'List 1' }, { name: 'List 2' }, { name: 'List 3' }])
//
//   await db.insert(tasks).values([
//     { name: 'Task 1', list_id: 1 },
//     { name: 'Task 2', list_id: 1 },
//     { name: 'Task 3', list_id: 1 },
//   ])
//
//   await db.insert(tasks).values([
//     { name: 'Task 1', list_id: 2 },
//     { name: 'Task 2', list_id: 2 },
//     { name: 'Task 3', list_id: 2 },
//   ])
//
//   await db.insert(tasks).values([
//     { name: 'Task 1', list_id: 3 },
//     { name: 'Task 2', list_id: 3 },
//     { name: 'Task 3', list_id: 3 },
//   ])
//
//   AsyncStorage.setItem('dbInitialized', 'true');
// }
