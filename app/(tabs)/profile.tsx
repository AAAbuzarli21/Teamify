import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { theme } from '../../src/theme';
import { performanceData, POSITIONS } from '../../src/data/mockData';

const { width } = Dimensions.get('window');

function StarsDisplay({ value, max = 5, size = 16 }: { value: number; max?: number; size?: number }) {
    return (
        <View style={{ flexDirection: 'row', gap: 2 }}>
            {Array.from({ length: max }).map((_, i) => (
                <Text key={i} style={{ fontSize: size, opacity: i < Math.round(value) ? 1 : 0.2 }}>⭐</Text>
            ))}
        </View>
    );
}

function MiniGraph() {
    const maxGoals = Math.max(...performanceData.map(d => d.goals));
    const barWidth = (width - 80) / performanceData.length - 8;

    return (
        <View style={styles.graphContainer}>
            <Text style={styles.graphTitle}>📈 Goals Per Month</Text>
            <View style={styles.graphBars}>
                {performanceData.map((d, i) => (
                    <View key={i} style={styles.barWrapper}>
                        <Text style={styles.barValue}>{d.goals}</Text>
                        <View style={[styles.bar, { height: (d.goals / maxGoals) * 80, width: barWidth }]}>
                            <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={StyleSheet.absoluteFill} />
                        </View>
                        <Text style={styles.barLabel}>{d.month}</Text>
                    </View>
                ))}
            </View>
            <View style={styles.ratingTrend}>
                <Text style={styles.ratingTrendLabel}>Rating Trend</Text>
                <View style={styles.ratingDots}>
                    {performanceData.map((d, i) => (
                        <View key={i} style={styles.ratingDotWrap}>
                            <View style={[styles.ratingDot, { backgroundColor: d.rating >= 4.5 ? theme.colors.primary : d.rating >= 4.0 ? theme.colors.accent : theme.colors.red }]} />
                            <Text style={styles.ratingDotVal}>{d.rating}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </View>
    );
}

export default function ProfileScreen() {
    const { currentUser, isAdmin, logout } = useApp();
    const router = useRouter();
    const [editMode, setEditMode] = useState(false);

    const winRate = Math.round((currentUser.wins / currentUser.gamesPlayed) * 100);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>👤 Profile</Text>
                <View style={styles.headerRight}>
                    {isAdmin && (
                        <TouchableOpacity style={styles.adminBtn} onPress={() => router.push('/admin/index' as any)}>
                            <Text style={styles.adminBtnText}>⚙️ Admin</Text>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
                        <Text style={styles.logoutText}>Sign Out</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.profileCardInner}>
                        <View style={styles.profileTop}>
                            <View style={styles.avatarWrap}>
                                <Text style={styles.avatar}>{currentUser.avatar}</Text>
                                <TouchableOpacity style={styles.editAvatarBtn}>
                                    <Text style={styles.editAvatarText}>📷</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={styles.profileName}>{currentUser.name} {currentUser.surname}</Text>
                                <Text style={styles.profileUsername}>@{currentUser.playerName}</Text>
                                <View style={styles.profileBadgeRow}>
                                    <Text style={styles.profilePos}>⚽ {currentUser.position}</Text>
                                    <Text style={styles.profileJersey}>#{currentUser.jerseyNumber}</Text>
                                </View>
                                <Text style={styles.profileLocation}>📍 {currentUser.location}</Text>
                            </View>
                        </View>

                        {/* Badges */}
                        {currentUser.badges.length > 0 && (
                            <View style={styles.badgesRow}>
                                {currentUser.badges.map((badge, i) => (
                                    <View key={i} style={styles.badge}>
                                        <Text style={styles.badgeText}>{badge}</Text>
                                    </View>
                                ))}
                            </View>
                        )}

                        {/* Athletic Info */}
                        <View style={styles.athleticInfo}>
                            <View style={styles.athleticRow}>
                                <Text style={styles.athleticLabel}>Favourite Team</Text>
                                <Text style={styles.athleticValue}>🏆 {currentUser.favouriteTeam}</Text>
                            </View>
                            <View style={styles.athleticRow}>
                                <Text style={styles.athleticLabel}>Age</Text>
                                <Text style={styles.athleticValue}>{currentUser.age} years</Text>
                            </View>
                            <View style={styles.athleticRow}>
                                <Text style={styles.athleticLabel}>Strength</Text>
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <View style={[styles.strengthBar, { width: currentUser.strength * 14 }]} />
                                    <Text style={styles.athleticValue}>{currentUser.strength}/10</Text>
                                </View>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Career Stats */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📊 Career Stats</Text>
                    <View style={styles.statsGrid}>
                        {[
                            { label: 'Games Played', value: currentUser.gamesPlayed, icon: '🎮' },
                            { label: 'Total Wins', value: currentUser.wins, icon: '🏆' },
                            { label: 'Win Rate', value: `${winRate}%`, icon: '📈' },
                            { label: 'Goals', value: currentUser.goals, icon: '⚽' },
                        ].map((stat, i) => (
                            <LinearGradient key={i} colors={['#1a2235', '#0f1929']} style={styles.statCard}>
                                <Text style={styles.statEmoji}>{stat.icon}</Text>
                                <Text style={styles.statValue}>{stat.value}</Text>
                                <Text style={styles.statLabel}>{stat.label}</Text>
                            </LinearGradient>
                        ))}
                    </View>
                </View>

                {/* Rating */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🏆 Your Player Rating</Text>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.ratingCard}>
                        <View style={styles.ratingMain}>
                            <Text style={styles.ratingBig}>{currentUser.rating}</Text>
                            <View>
                                <StarsDisplay value={currentUser.rating} />
                                <Text style={styles.ratingCount}>Based on {currentUser.reviewCount} reviews</Text>
                            </View>
                        </View>
                        <View style={styles.ratingBreakdown}>
                            {[
                                { label: 'Skill', value: currentUser.skill },
                                { label: 'Teamwork', value: currentUser.teamwork },
                                { label: 'Attitude', value: currentUser.attitude },
                            ].map(r => (
                                <View key={r.label} style={styles.ratingRow}>
                                    <Text style={styles.ratingRowLabel}>{r.label}</Text>
                                    <StarsDisplay value={r.value} size={14} />
                                    <Text style={styles.ratingRowVal}>{r.value}.0</Text>
                                </View>
                            ))}
                        </View>
                        <View style={styles.topPlayerBadge}>
                            <Text style={styles.topPlayerText}>🏅 Top 25% of all players!</Text>
                        </View>
                        <TouchableOpacity style={styles.viewReviewsBtn}>
                            <Text style={styles.viewReviewsText}>View All Reviews →</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </View>

                {/* Performance Chart */}
                <View style={styles.section}>
                    <MiniGraph />
                </View>

                {/* Social */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>👥 Social</Text>
                    <View style={styles.socialButtons}>
                        <TouchableOpacity style={styles.socialBtn} onPress={() => router.push('/profile/friends' as any)}>
                            <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.socialBtnInner}>
                                <Text style={styles.socialBtnEmoji}>👥</Text>
                                <Text style={styles.socialBtnTitle}>My Friends</Text>
                                <Text style={styles.socialBtnSub}>24 friends</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.socialBtn} onPress={() => router.push('/profile/requests' as any)}>
                            <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.socialBtnInner}>
                                <Text style={styles.socialBtnEmoji}>📬</Text>
                                <Text style={styles.socialBtnTitle}>Friend Requests</Text>
                                <View style={styles.requestBadge}><Text style={styles.requestBadgeText}>3</Text></View>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Notifications */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🔔 Recent Notifications</Text>
                    {[
                        { icon: '⭐', text: 'You received a new review! Mike rated you 5 stars!', time: '2h ago' },
                        { icon: '📈', text: 'Your rating increased! You\'re now 4.5 stars ⭐ (was 4.3)', time: '1d ago' },
                        { icon: '🏅', text: 'You unlocked a badge! 🏅 Highly Rated Player (4.8+ stars)', time: '2d ago' },
                    ].map((n, i) => (
                        <View key={i} style={styles.notifItem}>
                            <Text style={styles.notifIcon}>{n.icon}</Text>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.notifText}>{n.text}</Text>
                                <Text style={styles.notifTime}>{n.time}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 26 },
    headerRight: { flexDirection: 'row', gap: 8, alignItems: 'center' },
    adminBtn: { backgroundColor: theme.colors.secondary + '33', paddingHorizontal: 12, paddingVertical: 7, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.secondary },
    adminBtnText: { color: theme.colors.secondary, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    logoutBtn: { backgroundColor: theme.colors.red + '22', paddingHorizontal: 14, paddingVertical: 7, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.red + '55' },
    logoutText: { color: theme.colors.red, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    scroll: { paddingHorizontal: 20 },
    profileCard: { borderRadius: theme.radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border, marginBottom: 24 },
    profileCardInner: { padding: 20 },
    profileTop: { flexDirection: 'row', gap: 16, marginBottom: 16 },
    avatarWrap: { position: 'relative' },
    avatar: { fontSize: 64, width: 80, textAlign: 'center' },
    editAvatarBtn: { position: 'absolute', bottom: 0, right: 0, backgroundColor: theme.colors.primary, borderRadius: 12, width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
    editAvatarText: { fontSize: 12 },
    profileInfo: { flex: 1, justifyContent: 'center' },
    profileName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 20 },
    profileUsername: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 2 },
    profileBadgeRow: { flexDirection: 'row', gap: 12, marginTop: 6, alignItems: 'center' },
    profilePos: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    profileJersey: { color: theme.colors.accent, fontFamily: 'Inter_700Bold', fontSize: 13 },
    profileLocation: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 4 },
    badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
    badge: { backgroundColor: theme.colors.primary + '22', paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.primary + '44' },
    badgeText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    athleticInfo: { gap: 10, paddingTop: 12, borderTopWidth: 1, borderTopColor: theme.colors.border },
    athleticRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    athleticLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 13 },
    athleticValue: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    strengthBar: { height: 6, backgroundColor: theme.colors.primary, borderRadius: 3 },
    section: { marginBottom: 24 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18, marginBottom: 12 },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    statCard: { flex: 1, minWidth: (width - 62) / 2, borderRadius: theme.radius.lg, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
    statEmoji: { fontSize: 24, marginBottom: 8 },
    statValue: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 26 },
    statLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 4, textAlign: 'center' },
    ratingCard: { borderRadius: theme.radius.lg, padding: 20, borderWidth: 1, borderColor: theme.colors.border },
    ratingMain: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 16 },
    ratingBig: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 52 },
    ratingCount: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 4 },
    ratingBreakdown: { gap: 10, paddingTop: 14, borderTopWidth: 1, borderTopColor: theme.colors.border },
    ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    ratingRowLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, width: 72 },
    ratingRowVal: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 13, marginLeft: 'auto' },
    topPlayerBadge: { marginTop: 14, backgroundColor: theme.colors.accent + '22', borderRadius: theme.radius.md, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.accent + '44' },
    topPlayerText: { color: theme.colors.accent, fontFamily: 'Inter_700Bold', fontSize: 14 },
    viewReviewsBtn: { marginTop: 12, backgroundColor: theme.colors.primary + '11', borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center' },
    viewReviewsText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    graphContainer: { backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 16, borderWidth: 1, borderColor: theme.colors.border },
    graphTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15, marginBottom: 16 },
    graphBars: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 100 },
    barWrapper: { alignItems: 'center', gap: 4 },
    bar: { borderRadius: 4, overflow: 'hidden' },
    barValue: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 11 },
    barLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10 },
    ratingTrend: { marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: theme.colors.border },
    ratingTrendLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 12, marginBottom: 10 },
    ratingDots: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
    ratingDotWrap: { alignItems: 'center', gap: 4 },
    ratingDot: { width: 12, height: 12, borderRadius: 6 },
    ratingDotVal: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 10 },
    socialButtons: { flexDirection: 'row', gap: 12 },
    socialBtn: { flex: 1, borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    socialBtnInner: { padding: 18, alignItems: 'center', gap: 6 },
    socialBtnEmoji: { fontSize: 28 },
    socialBtnTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
    socialBtnSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12 },
    requestBadge: { backgroundColor: theme.colors.primary, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
    requestBadgeText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 12 },
    notifItem: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', backgroundColor: theme.colors.card, borderRadius: theme.radius.md, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: theme.colors.border },
    notifIcon: { fontSize: 22 },
    notifText: { color: theme.colors.text, fontFamily: 'Inter_400Regular', fontSize: 13 },
    notifTime: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 4 },
});
