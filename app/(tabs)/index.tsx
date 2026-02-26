import React, { useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    Dimensions, Animated, Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { theme } from '../../src/theme';
import { mockMatches } from '../../src/data/mockData';

const { width } = Dimensions.get('window');

function AnimatedBall({ style }: { style: any }) {
    const anim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(anim, { toValue: 1, duration: 6000, useNativeDriver: true, easing: Easing.inOut(Easing.quad) }),
                Animated.timing(anim, { toValue: 0, duration: 6000, useNativeDriver: true, easing: Easing.inOut(Easing.quad) }),
            ])
        ).start();
    }, []);
    const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -30] });
    const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
    return <Animated.Text style={[style, { transform: [{ translateY }, { rotate }] }]}>⚽</Animated.Text>;
}

function MatchCard({ match }: { match: typeof mockMatches[0] }) {
    const router = useRouter();
    return (
        <TouchableOpacity style={styles.matchCard} onPress={() => router.push(`/match/${match.id}` as any)} activeOpacity={0.8}>
            <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.matchCardInner}>
                <View style={styles.matchCardTop}>
                    <Text style={styles.matchEmoji}>⚽</Text>
                    <View style={styles.matchInfo}>
                        <Text style={styles.matchTitle}>{match.title}</Text>
                        <Text style={styles.matchDate}>{match.date} · {match.time}</Text>
                        <Text style={styles.matchLocation}>📍 {match.location}</Text>
                    </View>
                </View>
                <View style={styles.matchTeams}>
                    <Text style={styles.matchTeamName}>{match.teamA}</Text>
                    <Text style={styles.matchVs}>VS</Text>
                    <Text style={styles.matchTeamName}>{match.teamB}</Text>
                </View>
                <TouchableOpacity style={styles.matchJoinBtn} onPress={() => router.push(`/match/${match.id}` as any)}>
                    <Text style={styles.matchJoinText}>View Details →</Text>
                </TouchableOpacity>
            </LinearGradient>
        </TouchableOpacity>
    );
}

export default function HomeScreen() {
    const { currentUser, isAdmin } = useApp();
    const router = useRouter();
    const upcoming = mockMatches.filter(m => !m.isCompleted);

    const fadeIn = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(fadeIn, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    }, []);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            {/* Floating background balls */}
            <AnimatedBall style={[styles.bgBall, { top: 120, left: 30, fontSize: 60, opacity: 0.07 }]} />
            <AnimatedBall style={[styles.bgBall, { top: 300, right: 20, fontSize: 80, opacity: 0.05 }]} />
            <AnimatedBall style={[styles.bgBall, { bottom: 200, left: 60, fontSize: 50, opacity: 0.06 }]} />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Text style={styles.headerBall}>⚽</Text>
                    <Text style={styles.headerTitle}>TEAMIFY</Text>
                </View>
                <TouchableOpacity style={styles.userBadge} onPress={() => router.push('/(tabs)/profile' as any)}>
                    <Text style={styles.userAvatar}>{currentUser.avatar}</Text>
                    <View>
                        <Text style={styles.userName}>{currentUser.playerName}</Text>
                        <Text style={styles.userRating}>⭐ {currentUser.rating}</Text>
                    </View>
                    {isAdmin && <Text style={styles.adminBadge}>ADMIN</Text>}
                </TouchableOpacity>
            </View>

            <Animated.View style={{ flex: 1, opacity: fadeIn }}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                    {/* Hero */}
                    <View style={styles.heroSection}>
                        <Text style={styles.heroGreeting}>Good evening, {currentUser.name}! 👋</Text>
                        <Text style={styles.heroSub}>Ready to hit the field?</Text>
                        <View style={styles.heroStats}>
                            <View style={styles.heroStatItem}>
                                <Text style={styles.heroStatNum}>{currentUser.gamesPlayed}</Text>
                                <Text style={styles.heroStatLabel}>Games</Text>
                            </View>
                            <View style={styles.heroStatDivider} />
                            <View style={styles.heroStatItem}>
                                <Text style={styles.heroStatNum}>{currentUser.wins}</Text>
                                <Text style={styles.heroStatLabel}>Wins</Text>
                            </View>
                            <View style={styles.heroStatDivider} />
                            <View style={styles.heroStatItem}>
                                <Text style={styles.heroStatNum}>{currentUser.goals}</Text>
                                <Text style={styles.heroStatLabel}>Goals</Text>
                            </View>
                        </View>
                    </View>

                    {/* Quick Actions */}
                    <View style={styles.quickActions}>
                        <TouchableOpacity style={styles.qaBtn} onPress={() => router.push('/team/create' as any)} activeOpacity={0.8}>
                            <LinearGradient colors={[theme.colors.primary + '33', theme.colors.primary + '11']} style={styles.qaBtnInner}>
                                <Text style={styles.qaEmoji}>⚽</Text>
                                <Text style={styles.qaText}>Create Match</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.qaBtn} onPress={() => router.push('/(tabs)/find' as any)} activeOpacity={0.8}>
                            <LinearGradient colors={[theme.colors.secondary + '33', theme.colors.secondary + '11']} style={styles.qaBtnInner}>
                                <Text style={styles.qaEmoji}>🔍</Text>
                                <Text style={styles.qaText}>Find Players</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.qaBtn} onPress={() => router.push('/(tabs)/teams' as any)} activeOpacity={0.8}>
                            <LinearGradient colors={[theme.colors.accent + '33', theme.colors.accent + '11']} style={styles.qaBtnInner}>
                                <Text style={styles.qaEmoji}>👥</Text>
                                <Text style={styles.qaText}>My Teams</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>

                    {/* Next Games */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>🗓️ Next Games</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/matches' as any)}>
                            <Text style={styles.sectionSeeAll}>See all →</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll} contentContainerStyle={{ paddingLeft: 20, gap: 12 }}>
                        {upcoming.map(m => (
                            <MatchCard key={m.id} match={m} />
                        ))}
                    </ScrollView>

                    {/* Notifications Preview */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>🔔 Recent Activity</Text>
                    </View>
                    {[
                        { icon: '⭐', text: 'You received a new review! Mike rated you 5 stars.', time: '2h ago' },
                        { icon: '📱', text: 'Sunday Football starts in 1 hour!', time: '3h ago' },
                        { icon: '👥', text: 'John Smith sent you a friend request', time: '1d ago' },
                    ].map((n, i) => (
                        <View key={i} style={styles.notifCard}>
                            <Text style={styles.notifIcon}>{n.icon}</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.notifText}>{n.text}</Text>
                                <Text style={styles.notifTime}>{n.time}</Text>
                            </View>
                        </View>
                    ))}

                    <View style={{ height: 32 }} />
                </ScrollView>
            </Animated.View>

            {/* Create Match FAB */}
            <TouchableOpacity style={styles.fab} onPress={() => router.push('/team/create' as any)} activeOpacity={0.8}>
                <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.fabInner}>
                    <Text style={styles.fabIcon}>+</Text>
                </LinearGradient>
            </TouchableOpacity>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    bgBall: { position: 'absolute' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 12 },
    headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    headerBall: { fontSize: 26 },
    headerTitle: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 20, letterSpacing: 4 },
    userBadge: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: theme.colors.card, borderRadius: theme.radius.full, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: theme.colors.border },
    userAvatar: { fontSize: 22 },
    userName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    userRating: { color: theme.colors.accent, fontFamily: 'Inter_400Regular', fontSize: 11 },
    adminBadge: { backgroundColor: theme.colors.secondary, color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 9, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, letterSpacing: 1 },
    scroll: { paddingBottom: 100 },
    heroSection: { marginHorizontal: 20, marginTop: 8, backgroundColor: theme.colors.card, borderRadius: theme.radius.xl, padding: 20, borderWidth: 1, borderColor: theme.colors.border },
    heroGreeting: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 22 },
    heroSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 2 },
    heroStats: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: theme.colors.border },
    heroStatItem: { alignItems: 'center' },
    heroStatNum: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 28 },
    heroStatLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    heroStatDivider: { width: 1, height: 40, backgroundColor: theme.colors.border },
    quickActions: { flexDirection: 'row', marginHorizontal: 20, marginTop: 20, gap: 10 },
    qaBtn: { flex: 1, borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    qaBtnInner: { padding: 16, alignItems: 'center', gap: 8 },
    qaEmoji: { fontSize: 24 },
    qaText: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 11, textAlign: 'center' },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 20, marginTop: 28, marginBottom: 12 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17 },
    sectionSeeAll: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    horizontalScroll: { paddingBottom: 8 },
    matchCard: { width: 260, borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    matchCardInner: { padding: 16 },
    matchCardTop: { flexDirection: 'row', gap: 12, marginBottom: 12 },
    matchEmoji: { fontSize: 32 },
    matchInfo: { flex: 1 },
    matchTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    matchDate: { color: theme.colors.primary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    matchLocation: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
    matchTeams: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, paddingVertical: 8, borderTopWidth: 1, borderTopColor: theme.colors.border },
    matchTeamName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 13, flex: 1 },
    matchVs: { color: theme.colors.textMuted, fontFamily: 'Inter_900Black', fontSize: 11, paddingHorizontal: 8 },
    matchJoinBtn: { backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.md, paddingVertical: 8, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary + '44' },
    matchJoinText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    notifCard: { flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 20, marginBottom: 8, backgroundColor: theme.colors.card, borderRadius: theme.radius.md, padding: 14, gap: 12, borderWidth: 1, borderColor: theme.colors.border },
    notifIcon: { fontSize: 22 },
    notifText: { color: theme.colors.text, fontFamily: 'Inter_400Regular', fontSize: 13 },
    notifTime: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 4 },
    fab: { position: 'absolute', bottom: 100, right: 24, borderRadius: 28, overflow: 'hidden', elevation: 8, shadowColor: theme.colors.primary, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 4 } },
    fabInner: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
    fabIcon: { color: '#000', fontFamily: 'Inter_900Black', fontSize: 28, lineHeight: 32 },
});
