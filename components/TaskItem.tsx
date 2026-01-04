import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  task: string;
  done: boolean;
  onToggle: () => void;
  onLongPress: () => void;
}

export default function TaskItem({ task, done, onToggle, onLongPress }: Props) {
  return (
    <TouchableOpacity onPress={onToggle} onLongPress={onLongPress} style={styles.container}>
      <Text style={[styles.text, done && styles.done]}>{task}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { padding: 14, borderBottomWidth: 1 },
  text: { fontSize: 18 },
  done: { textDecorationLine: 'line-through', color: 'gray' },
});
