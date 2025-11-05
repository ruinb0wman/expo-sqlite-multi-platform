import { useState, useEffect } from "react";
import { Text, View } from "react-native";
import { getAllTasks, tasks } from "@/db";

export default function Index() {
  const [data, setData] = useState<Array<typeof tasks.$inferSelect>>([]);

  useEffect(() => {
    setTasks();
  }, [])

  async function setTasks() {
    const tasks = await getAllTasks();
    console.log('tasks', tasks);
    setData(tasks);
  }

  return (
    <View >
      {
        data.map(item => {
          return <Text key={item.id}>{item.name}</Text>
        })
      }
    </View>
  );
}
