import { COLORS } from "@/styles/theme";
import { ScrollView, StyleSheet, Text } from "react-native";


export default function Homepage() {
    return (
        <ScrollView style={homepageStyles.homepageContainer}>
            <Text style={homepageStyles.mainTitle}>HomeView</Text>
        </ScrollView>
    );
}

const homepageStyles = StyleSheet.create({
    homepageContainer: {
        display: "flex",
        flexDirection: "column",
        width: "99%",
        padding: 20
    },
    mainTitle: {
        color: COLORS.onBackground,
        alignItems: "center",
        fontSize: 40,
        alignSelf: "flex-start",
        marginRight: "auto",
        fontWeight: "bold"
    }

})