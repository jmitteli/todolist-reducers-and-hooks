import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from './types/Task';
import Row from './components/Row';
import TaskInput from './components/TaskInput';
import { useTodos } from './hooks/useTodos';



export default function App() {

   const { tasks, input, setInput, addTask, toggleTask, removeTask } = useTodos()



  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.headerText}>Todo list</Text>
        <TaskInput value={input} onChangeText={setInput} onSave={() => addTask(input)} />
      </View>
      <FlatList<Task>
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Row item={item} onToggle={toggleTask} onRemove={removeTask} />}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'center',
  },
  headerText: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 16
  }
});
