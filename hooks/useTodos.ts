import { useReducer, useState } from "react"
import { todoReducer } from '../reducers/todoReducer'



export function useTodos() {
  const [tasks, dispatch] = useReducer(todoReducer, [])
  const [input, setInput] = useState<string>("")

  const addTask = (text: string) => {
    const trimmedText = text.trim()
    if (!trimmedText) return
    dispatch({ type: 'ADD', id: Date.now(), text: trimmedText })
    setInput("")
  }
  const toggleTask = (id: number) => {
    dispatch({ type: 'TOGGLE', id })
  }

  const removeTask = (id: number) => {
    dispatch({ type: 'REMOVE', id })
  }

  return { tasks, input, setInput, addTask, toggleTask, removeTask }
}  