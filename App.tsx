import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from './types/Task';
import Row from './components/Row';
import AsyncStorage from '@react-native-async-storage/async-storage'
import TaskInput from './components/TaskInput';

//Storage key for the stored data in AsyncStorage
const TASKS_KEY = 'tasks'

export default function App() {
  const [input, setInput] = useState<string>("")
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoaded, setIsLoaded] = useState<boolean>(false)//Indicates if the data has been loaded

  //Loads the tasks from async storage at teh start
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedJson = await AsyncStorage.getItem(TASKS_KEY)
        if (storedJson !== null) {
          //When loading the data it is stored in the AS as string so it needs to be parsed back into JSON format before making a new array
          const storedTasks: Task[] = JSON.parse(storedJson)
          setTasks(storedTasks)
        }
      } catch (error) {
        console.log("Loading tasks failed", error)
      } finally {
        setIsLoaded(true)
      }
    }
    loadTasks()
  }, [])

  useEffect(() => {
    if (!isLoaded) return

    const saveTasks = async () => {
      try {
        //JSON.stringify turns the array back into a string to be saved in the AS
        await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
      } catch (error) {
        console.log("Saving tasks failed", error)
      }
    }
    saveTasks()
  }, [tasks, isLoaded])

  const addTask = () => {
    if (!input.trim()) return

    const id = tasks.length + 1
    const task: Task = { id, text: input, completed: 0 }
    setTasks([...tasks, task])
    setInput("")
  }

  const toggleTask = (id: number) => {
    const completedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, completed: task.completed === 1 ? 0 : 1 }
        : task
    )
    setTasks(completedTasks)
  }

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.headerText}>Todo list</Text>
        <TaskInput value={input} onChangeText={setInput} onSave={addTask} />
      </View>
      <FlatList<Task>
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Row item={item} onToggle={toggleTask} />}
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
