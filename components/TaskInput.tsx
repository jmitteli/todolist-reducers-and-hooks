import { Button, StyleSheet, TextInput, View } from 'react-native'

type TaskInputProps = {
    value: string
    onChangeText: (text: string) => void
    onSave: () => void
}

export default function TaskInput({ value, onChangeText, onSave }: TaskInputProps) {
    return (
        <View style={styles.inputRow}>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder="Enter task"
                onSubmitEditing={onSave}
            />
            <Button title="Save" onPress={onSave} />
        </View >
    )
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',   // place children side by side instead of on top of each other
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,                // take all remaining space, the button keeps its own width
    paddingVertical: 8,
  },
})