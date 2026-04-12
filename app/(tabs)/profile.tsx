import { useRouter } from "expo-router";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { theme } from "../../constants/theme";
import { COLORS, TYPOGRAPHY } from "../constants/theme";


export default function ProfileScreen() {
    const router = useRouter();

    function onSairPress() {
        router.replace("/login");
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Image
                    source={{
                        uri: "https://garagem360.com.br/wp-content/uploads/2021/12/bmw_f-850-gs_2019_1_26022019_2338_960_720.jpg"
                    }}
                    style={styles.profileImage}
                />

                <Text style={styles.textName}>Diego/Wallace</Text>

                <Text style={styles.textBio}>
                    Off-Road  | 4x4 | Trilhas | Aventura | Natureza
                </Text>

                <TouchableOpacity
                    style={styles.botaoSair}
                    onPress={onSairPress}
                >
                    <Text style={styles.botaoSairText}>Sair</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        backgroundColor: COLORS.background,
        justifyContent: "center",
        alignItems: "center",
        padding: theme.spacing.medium
    },
    botaoSair: {
        marginTop: theme.spacing.large,
        backgroundColor: theme.colors.accent,
        paddingVertical: theme.spacing.medium,
        paddingHorizontal: theme.spacing.xlarge,
        borderRadius: theme.borderRadius.xlarge,

        marginTop: 20,
        backgroundColor: COLORS.error,
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,

        alignItems: "center"
    },
    botaoSairText: {
        color: theme.colors.surface,
        fontSize: 16,
        fontWeight: 'bold',
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: theme.spacing.small
    },
    card: {

        backgroundColor: theme.colors.surface,
        padding: theme.spacing.xlarge,
        borderRadius: 0, // Quadrado

        backgroundColor: COLORS.surface,
        padding: 30,
        borderRadius: 15,

        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
        width: "100%",
        maxWidth: 250,
        borderWidth: 2,
        borderColor: theme.colors.primary,
    },
    textName: {

        fontSize: 24,
        fontWeight: "bold",
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.small

        ...TYPOGRAPHY.h2,
        marginBottom: 10

    },
    textBio: {
        ...TYPOGRAPHY.body,
        textAlign: "center",

        color: theme.colors.textSecondary,
        lineHeight: 22
        lineHeight: 22,
        marginBottom: 20
    }
});