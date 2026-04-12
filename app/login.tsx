import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../constants/theme";

export default function LoginScreen() {
    const router = useRouter();

    function logar() {
        router.replace("/(tabs)/home")
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.innerContainer}>
                <Ionicons
                    name="apps-outline"
                    size={64}
                    color={theme.colors.primary}
                    style={styles.logo}
                />
                <Text style={styles.title}>Acesse sua conta</Text>

                <Text style={styles.label}>E-mail</Text>
                <TextInput
                    style={styles.input}
                    placeholder="email@example.com"
                    keyboardType="email-address"
                    placeholderTextColor={theme.colors.textSecondary}
                />

                <Text style={styles.label}>Senha</Text>
                <TextInput
                    style={styles.input}
                    placeholder="*********"
                    secureTextEntry
                    placeholderTextColor={theme.colors.textSecondary}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={logar}
                >
                    <Text style={styles.buttonText}>Entrar</Text>
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.surface
    },
    innerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: theme.spacing.medium,
        paddingBottom: theme.spacing.xlarge
    },
    logo: {
        marginBottom: theme.spacing.small
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.xlarge
    },
    label: {
        alignSelf: "flex-start",
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.small,
    },
    input: {
        width: "100%",
        height: 50,
        borderWidth: 1,
        borderColor: theme.colors.textSecondary,
        borderRadius: theme.borderRadius.medium,
        paddingHorizontal: theme.spacing.medium,
        fontSize: 16,
        color: theme.colors.textPrimary,
        backgroundColor: theme.colors.background,
        marginBottom: theme.spacing.medium
    },
    button: {
        width: "100%",
        height: 50,
        borderRadius: theme.borderRadius.medium,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: theme.spacing.small,
        backgroundColor: theme.colors.primary
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.surface
    }
});