import { Tabs } from 'expo-router';
import { Text, View, StyleSheet } from 'react-native';
import { theme } from '../../src/theme';

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
    return (
        <View style={[styles.tabItem, focused && styles.tabItemActive]}>
            <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>{emoji}</Text>
            <Text style={[styles.tabLabel, { color: focused ? theme.colors.primary : theme.colors.textMuted }]}>{label}</Text>
        </View>
    );
}

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" label="Home" focused={focused} /> }}
            />
            <Tabs.Screen
                name="teams"
                options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👥" label="Teams" focused={focused} /> }}
            />
            <Tabs.Screen
                name="matches"
                options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="⚽" label="Matches" focused={focused} /> }}
            />
            <Tabs.Screen
                name="chat"
                options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="💬" label="Chat" focused={focused} /> }}
            />
            <Tabs.Screen
                name="find"
                options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="🔍" label="Find" focused={focused} /> }}
            />
            <Tabs.Screen
                name="profile"
                options={{ tabBarIcon: ({ focused }) => <TabIcon emoji="👤" label="Profile" focused={focused} /> }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: '#0d1220',
        borderTopColor: '#1e3a5f',
        borderTopWidth: 1,
        height: 72,
        paddingBottom: 8,
        paddingTop: 4,
    },
    tabItem: { alignItems: 'center', justifyContent: 'center', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 12, minWidth: 52 },
    tabItemActive: { backgroundColor: 'rgba(0,255,136,0.08)' },
    tabEmoji: { fontSize: 22, opacity: 0.5 },
    tabEmojiActive: { opacity: 1 },
    tabLabel: { fontSize: 10, fontFamily: 'Inter_600SemiBold', marginTop: 2 },
});
