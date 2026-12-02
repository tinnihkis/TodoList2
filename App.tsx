import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos } from './hooks/useTodos';

export default function App() {
  const [input, setInput] = useState('');
  const { todos, addTodo, removeTodo } = useTodos();

  const handleAddTodo = () => {
    addTodo(input);
    setInput('');
  };

  return (
    <SafeAreaView style={styles.container} edges={[]}>
      <StatusBar
        backgroundColor="#D946A8"
        barStyle="light-content"
      />

      <View style={styles.header}>
        <Text style={styles.heading}>Simple Todo</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter a task..."
            value={input}
            onChangeText={setInput}
          />

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddTodo}
          >
            <Text style={styles.addButtonText}>Add</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={todos}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.todo}>
              <Text>{item.title}</Text>
              <TouchableOpacity onPress={() => removeTodo(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#D946A8',
    paddingTop: 55,
    paddingBottom: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D946A8',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#D946A8',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  todo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  delete: {
    color: 'red',
  },
});

