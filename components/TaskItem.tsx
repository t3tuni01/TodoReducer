import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

interface TaskItemProps {
  task: string;
  done: boolean;
  onToggle: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, done, onToggle }) => {
  return (
    <TouchableOpacity onPress={onToggle} style={styles.container}>
      <Text style={[styles.text, done && styles.doneText]}>{task}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  text: { fontSize: 18 },
  doneText: { textDecorationLine: 'line-through', color: 'gray' },
});

export default TaskItem;
