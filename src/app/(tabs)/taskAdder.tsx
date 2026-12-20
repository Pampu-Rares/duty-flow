import { COLORS } from "@/styles/theme";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";


export default function TaskAdder() {
    const [hasFamily, setHasFamily] = useState(false);

    const handleJoin = () => setHasFamily(false)
    return (
        !hasFamily ? (
            <View style={taskAdderStyles.taskAdderContainer}>
                <Text style={taskAdderStyles.mainTitle}>Join a Family</Text>
                <Text style={taskAdderStyles.textLabels}>To add a task, first join a family.</Text>
                <Pressable style={({pressed}) => [
                    taskAdderStyles.buttonNormal,
                    pressed && taskAdderStyles.buttonPressed
                ]} onPress={handleJoin}><Text style={taskAdderStyles.buttonText}>Join Family</Text></Pressable>
            </View>
        ) : (
            <View style={taskAdderStyles.taskAdderContainer}>
                <Text style={taskAdderStyles.mainTitle}>Add Task</Text>
                <View>
                    <Text style={taskAdderStyles.textLabels}>Task name</Text>
                </View>
            </View>
        )
        
    );
}

const taskAdderStyles = StyleSheet.create({
    taskAdderContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "99%",
        gap: 20,
        padding: 20
    },
    mainTitle: {
        color: COLORS.onBackground,
        alignItems: "center",
        fontSize: 40,
        alignSelf: "flex-start",
        marginRight: "auto",
        fontWeight: "bold",
        marginBottom: 20
    },
    textLabels: {
        color: COLORS.onBackground,
        fontSize: 20,
        marginRight: "auto"
    },
    buttonNormal: {
        backgroundColor: COLORS.accent,
        borderRadius: 20,
        padding: 10,
        width: "60%",
    },
    buttonPressed: {
        backgroundColor: COLORS.onAccent
    },
    buttonText: {
        textAlign: "center",
        fontSize: 25
    }
})