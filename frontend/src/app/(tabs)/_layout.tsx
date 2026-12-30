import { COLORS } from "@/styles/theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";


export default function TabsLayout() {
    return <Tabs screenOptions={{
        headerShown: false,
        sceneStyle: {
            backgroundColor: COLORS.background,
            padding: 20
        },
        tabBarStyle: {
            backgroundColor: COLORS.tertiary,
            borderTopColor: COLORS.tertiary
        },
        tabBarActiveTintColor: COLORS.onSecondary,
        tabBarInactiveTintColor: COLORS.accent
    }}>
        <Tabs.Screen name="index" options={{
            title: 'home',
            tabBarIcon: ({color, size}) => (
                <Ionicons name='home' size={size} color = {color as string} />
            )   
        }} />
        <Tabs.Screen name="taskAdder" options={{
            title: 'task adder',
            tabBarIcon: ({color, size}) => (
                <Ionicons name='add-circle' size={size} color={color as string} />
            )
        }} />
    </Tabs>
}