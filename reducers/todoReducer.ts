import { Task } from "../types/Task";


export type TodoAction =
| { type: 'ADD', id: number, text: string}
| { type: 'TOGGLE', id: number}
| { type: 'REMOVE', id: number}


export function todoReducer(state: Task[], action: TodoAction): Task []{
    switch (action.type) {
        case 'ADD': {
            const newTask: Task = {id: action.id, text: action.text, completed: 0}
            return [ ...state, newTask]
        }
        case 'TOGGLE': 
            return state.map((task) => 
            task.id === action.id
            ? { ...task, completed: task.completed === 1 ? 0 :1}
            : task
        )
        case 'REMOVE':
            return state.filter((task) => task.id !== action.id)
        default: 
            return state
    }
}