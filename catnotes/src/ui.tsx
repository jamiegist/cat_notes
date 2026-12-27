import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

export const colors = { bg: '#EEF0F7', card: '#FFFFFF', ink: '#252840', muted: '#6E7191', accent: '#5B4FC4', danger: '#B3364A'};

// Cat background art here later
export function Screen({ children }: { children: ReactNode }) {
    return <View style={styles.screen}>{children}</View>;
}

export function AddBar(props: { value: string; placeholder: string; onChange: (v: string) => void; onAdd: () => void }) {
    return (
        <TextInput
            style={styles.input}
            value={props.value}
            onChangeText={props.onChange}
            onSubmitEditing={props.onAdd}
            placeholder={props.placeholder}
            placeholderTextColor={colors.muted}
            returnKeyType="done"
        />
    );
}

export function SwipeRow({ children, onDelete }: { children: ReactNode; onDelete: () => void}) {
    return (
        <Swipeable
            renderRightActions={() => (
                <Pressable style={styles.delete} onPress={onDelete}>
                    <Text style={styles.deleteText}>Delete</Text>
                </Pressable>
            )}>
            <View style={styles.row}>{children}</View>
        </Swipeable>
    );
}

export const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.bg, padding: 16},
    input: { backgroundColor: colors.card, color: colors.ink,
    borderRadius: 12, padding: 14, fontSize: 17, marginBottom: 12
    },
    row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: 16, borderBottomWidth: 1, borderColor: colors.bg },
    text: { flex: 1, fontSize: 17, color: colors.ink },
    done: { color: colors.muted },
    struck: { textDecorationLine: 'line-through'},
    mark: { fontSize: 22, color: colors.accent, marginRight: 12 },
    empty: { color: colors.muted, textAlign: 'center', marginTop: 32 },
    delete: { backgroundColor: colors.danger, justifyContent: 'center', paddingHorizontal: 20 },
    deleteText: { color: '#FFFFFF', fontWeight: '600' },
});