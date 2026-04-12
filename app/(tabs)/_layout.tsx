import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

import { theme } from "../../constants/theme";
=======
import { COLORS } from "../constants/theme";


export default function TabLayout() {
    return (
        <Tabs screenOptions={{
            headerShown: false,

            tabBarActiveTintColor: theme.colors.primary,
            tabBarInactiveTintColor: theme.colors.textSecondary,
            tabBarStyle: { backgroundColor: theme.colors.surface }

            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textMuted,
            tabBarStyle: {
                backgroundColor: COLORS.surface,
                borderTopColor: COLORS.border,
            }

        }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color} />
                }}
            />


            <Tabs.Screen
                name="cart"
                options={{
                    title: "Carrinho",
                    tabBarIcon: ({ color }) => <FontAwesome name="shopping-cart" size={24} color={color} />
                }}
            />

            <Tabs.Screen
                name="tickets"
                options={{
                    title: "Bilhetes",
                    tabBarIcon: ({ color }) => <FontAwesome name="ticket" size={24} color={color} />
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
            <Tabs.Screen 
                name="cart" 
                options={{ 
                    title: "Carrinho",
                    tabBarIcon: ({ color }) => <FontAwesome name="shopping-cart" size={24} color={color} /> 
                }} 
            />

            <Tabs.Screen 
                name="tickets" 
                options={{ 
                    title: "Bilhetes",
                    tabBarIcon: ({ color }) => <FontAwesome name="ticket" size={24} color={color} /> 
                }} 
            />

            <Tabs.Screen 
                name="profile" 
                options={{ 

                    title: "Perfil",
                    tabBarIcon: ({ color }) => <FontAwesome name="user" size={24} color={color} />
                }}
            />
        </Tabs>
    )
}