import React, { useState, useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, TouchableOpacity, Dimensions,
    Animated, Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import { theme } from '../src/theme';

const { width, height } = Dimensions.get('window');

const NUM_PARTICLES = 18;

function Particle({ index }: { index: number }) {
    const anim = useRef(new Animated.Value(0)).current;
    const x = useRef(Math.random() * width).current;
    const duration = useRef(3000 + Math.random() * 4000).current;
    const size = useRef(4 + Math.random() * 8).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(anim, { toValue: 1, duration, useNativeDriver: true, easing: Easing.linear }),
            ])
        ).start();
    }, []);

    const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [height + 20, -20] });
    const opacity = anim.interpolate({ inputRange: [0, 0.1, 0.9, 1], outputRange: [0, 0.7, 0.7, 0] });

    return (
        <Animated.View style={[styles.particle, { left: x, width: size, height: size, borderRadius: size / 2, transform: [{ translateY }], opacity }]} />
    );
}

export default function LoginScreen() {
    const { login } = useApp();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const floatAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1.08, duration: 1200, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
            ])
        ).start();
        Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, { toValue: -12, duration: 2000, useNativeDriver: true, easing: Easing.inOut(Easing.sin) }),
                Animated.timing(floatAnim, { toValue: 0, duration: 2000, useNativeDriver: true, easing: Easing.inOut(Easing.sin) }),
            ])
        ).start();
    }, []);

    const handleLogin = (provider: string) => {
        setLoading(true);
        setTimeout(() => { login(); router.replace('/(tabs)'); }, 1200);
    };

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            {Array.from({ length: NUM_PARTICLES }).map((_, i) => <Particle key={i} index={i} />)}

            {/* Top-left ball */}
            <View style={styles.topLeftBall}>
                <Text style={styles.topBallEmoji}>⚽</Text>
                <Text style={styles.appNameSmall}>TEAMIFY</Text>
            </View>

            {/* Hero */}
            <View style={styles.hero}>
                <Animated.View style={{ transform: [{ scale: pulseAnim }, { translateY: floatAnim }] }}>
                    <Text style={styles.ballEmoji}>⚽</Text>
                </Animated.View>
                <Text style={styles.heroTitle}>TEAMIFY</Text>
                <Text style={styles.heroSub}>Your ultimate football companion</Text>
                <View style={styles.heroDivider} />
                <Text style={styles.heroTagline}>Build teams. Play matches. Dominate.</Text>
            </View>

            {/* Auth Buttons */}
            <View style={styles.authContainer}>
                <TouchableOpacity
                    style={styles.googleBtn}
                    onPress={() => handleLogin('google')}
                    disabled={loading}
                    activeOpacity={0.85}
                >
                    <Text style={styles.googleIcon}>G</Text>
                    <Text style={styles.btnText}>Continue with Google</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.appleBtn}
                    onPress={() => handleLogin('apple')}
                    disabled={loading}
                    activeOpacity={0.85}
                >
                    <Text style={styles.appleIcon}></Text>
                    <Text style={styles.btnText}>Continue with Apple</Text>
                </TouchableOpacity>

                <Text style={styles.terms}>
                    By continuing, you agree to our{' '}
                    <Text style={styles.termsLink}>Terms of Service</Text> &{' '}
                    <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 60 },
    particle: { position: 'absolute', backgroundColor: theme.colors.primary },
    topLeftBall: { position: 'absolute', top: 58, left: 24, flexDirection: 'row', alignItems: 'center', gap: 8 },
    topBallEmoji: { fontSize: 28 },
    appNameSmall: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 16, letterSpacing: 4 },
    hero: { alignItems: 'center', flex: 1, justifyContent: 'center', paddingTop: 40 },
    ballEmoji: { fontSize: 100, marginBottom: 8 },
    heroTitle: { color: theme.colors.text, fontFamily: 'Inter_900Black', fontSize: 52, letterSpacing: 6, textShadowColor: theme.colors.primary, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 20 },
    heroSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 16, marginTop: 8, letterSpacing: 1 },
    heroDivider: { width: 60, height: 2, backgroundColor: theme.colors.primary, borderRadius: 2, marginVertical: 20 },
    heroTagline: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 13, letterSpacing: 2 },
    authContainer: { width: '100%', paddingHorizontal: 32, gap: 14, alignItems: 'center' },
    googleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: theme.radius.lg, paddingVertical: 16, paddingHorizontal: 24, width: '100%', gap: 12 },
    appleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1c1c1e', borderRadius: theme.radius.lg, borderWidth: 1, borderColor: '#333', paddingVertical: 16, paddingHorizontal: 24, width: '100%', gap: 12 },
    googleIcon: { fontFamily: 'Inter_700Bold', fontSize: 20, color: '#4285F4' },
    appleIcon: { fontSize: 20, color: '#fff' },
    btnText: { fontFamily: 'Inter_600SemiBold', fontSize: 16, color: '#000' },
    terms: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, textAlign: 'center', marginTop: 8 },
    termsLink: { color: theme.colors.primary },
});
