import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_900Black } from '@expo-google-fonts/inter';
import { Stack, Redirect } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from '../src/context/AppContext';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
    const { isLoggedIn } = useApp();
    if (!isLoggedIn) {
        return (
            <>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="login" />
                </Stack>
                <Redirect href="/login" />
            </>
        );
    }
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="team/[id]" options={{ presentation: 'card' }} />
            <Stack.Screen name="team/create" options={{ presentation: 'modal' }} />
            <Stack.Screen name="team/divide" options={{ presentation: 'modal' }} />
            <Stack.Screen name="match/[id]" options={{ presentation: 'card' }} />
            <Stack.Screen name="match/review" options={{ presentation: 'modal' }} />
            <Stack.Screen name="player/[id]" options={{ presentation: 'card' }} />
            <Stack.Screen name="chat/[id]" options={{ presentation: 'card' }} />
            <Stack.Screen name="profile/friends" options={{ presentation: 'card' }} />
            <Stack.Screen name="profile/requests" options={{ presentation: 'card' }} />
            <Stack.Screen name="admin/index" options={{ presentation: 'card' }} />
        </Stack>
    );
}

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_900Black,
    });

    useEffect(() => {
        if (fontsLoaded) SplashScreen.hideAsync();
    }, [fontsLoaded]);

    if (!fontsLoaded) return null;

    return (
        <AppProvider>
            <StatusBar style="light" />
            <RootNavigator />
        </AppProvider>
    );
}
