import React from 'react';
import { SafeAreaView, FlatList, StyleSheet } from 'react-native';
import { useTodos } from './hooks/useTodos';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';

export default function App() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();

  return (
    <SafeAreaView style={styles.container}>
      <TaskInput onAddTask={addTodo} />
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item.text}
            done={item.done}
            onToggle={() => toggleTodo(item.id)}
            onLongPress={() => removeTodo(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
