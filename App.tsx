import React, { useState, useEffect } from 'react';
import { SafeAreaView, FlatList, StyleSheet, View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from './components/TaskItem';
import TaskInput from './components/TaskInput';

interface Task {
  id: string;
  text: string;
  done: boolean;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  const loadTasks = async () => {
    const json = await AsyncStorage.getItem('@tasks');
    if (json) setTasks(JSON.parse(json));
  };

  const saveTasks = async () => {
    await AsyncStorage.setItem('@tasks', JSON.stringify(tasks));
  };

  const addTask = (text: string) => {
    setTasks(prev => [...prev, { id: Date.now().toString(), text, done: false }]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TaskInput onAddTask={addTask} />
      {tasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text>No tasks yet</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TaskItem task={item.text} done={item.done} onToggle={() => toggleTask(item.id)} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
