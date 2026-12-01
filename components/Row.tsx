import { View, Text, StyleSheet, Pressable } from 'react-native'
import { Task } from '../types/Task'

interface TodoRowProps{
    item: Task
    onToggle: (id: number) => void
    onRemove: (id: number) => void
}

export default function Row({item, onToggle, onRemove}: TodoRowProps) {
    return (
        <View style={styles.todoRow}>
            <Pressable 
            onPress={() => onToggle(item.id)} 
            onLongPress={() => onRemove(item.id)}
            style={styles.todoRow}>

            <Text style={[styles.todoText, item.completed === 1 && styles.completedText]}>{item.text}</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    todoRow: {
        flexDirection: 'row',
        padding: 4,
        margin: 4,
        marginBottom: 8,
        alignItems: 'center'
    },
    todoText: {
        flex: 1,
        fontSize: 18,
        color: '#000'
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#000'
    }
})