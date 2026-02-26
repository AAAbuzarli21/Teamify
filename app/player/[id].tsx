import React from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { theme } from '../../src/theme';
import { mockPlayers } from '../../src/data/mockData';

export default function PlayerProfileScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const player = mockPlayers.find(p => p.id === id) ?? mockPlayers[0];

    const winRate = Math.round((player.wins / player.gamesPlayed) * 100);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <View style={[styles.onlineIndicator, { backgroundColor: player.isOnline ? theme.colors.online : theme.colors.offline }]}>
                    <Text style={styles.onlineText}>{player.isOnline ? 'Online' : 'Offline'}</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Hero */}
                <View style={styles.heroSection}>
                    <Text style={styles.heroAvatar}>{player.avatar}</Text>
                    <Text style={styles.heroName}>{player.name} {player.surname}</Text>
                    <Text style={styles.heroUsername}>@{player.playerName}</Text>
                    <View style={styles.heroBadges}>
                        <Text style={styles.heroBadge}>⚽ {player.position}</Text>
                        <Text style={styles.heroBadge}>#{player.jerseyNumber}</Text>
                        <Text style={styles.heroBadge}>📍 {player.location}</Text>
                    </View>
                    {player.badges.length > 0 && (
                        <View style={styles.badgesRow}>
                            {player.badges.map((b, i) => (
                                <View key={i} style={styles.badge}>
                                    <Text style={styles.badgeText}>{b}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                {/* Rating card */}
                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.ratingCard}>
                    <View style={styles.ratingMainRow}>
                        <Text style={styles.ratingNumber}>{player.rating}</Text>
                        <View>
                            <Text style={styles.ratingStars}>{Array.from({ length: 5 }).map((_, i) => i < Math.round(player.rating) ? '⭐' : '☆').join('')}</Text>
                            <Text style={styles.ratingCount}>Based on {player.reviewCount} reviews</Text>
                        </View>
                    </View>
                    <View style={styles.ratingCategories}>
                        {[{ label: 'Skill', v: player.skill }, { label: 'Teamwork', v: player.teamwork }, { label: 'Attitude', v: player.attitude }].map(r => (
                            <View key={r.label} style={styles.ratingCatItem}>
                                <Text style={styles.ratingCatLabel}>{r.label}</Text>
                                <Text style={styles.ratingCatStars}>{Array.from({ length: 5 }).map((_, i) => i < r.v ? '⭐' : '☆').join('')}</Text>
                                <Text style={styles.ratingCatVal}>{r.v}.0</Text>
                            </View>
                        ))}
                    </View>
                </LinearGradient>

                {/* Stats grid */}
                <View style={styles.statsGrid}>
                    {[
                        { label: 'Games', value: player.gamesPlayed, icon: '🎮' },
                        { label: 'Wins', value: player.wins, icon: '🏆' },
                        { label: 'Win Rate', value: `${winRate}%`, icon: '📈' },
                        { label: 'Goals', value: player.goals, icon: '⚽' },
                    ].map((s, i) => (
                        <LinearGradient key={i} colors={['#1a2235', '#0f1929']} style={styles.statCard}>
                            <Text style={styles.statEmoji}>{s.icon}</Text>
                            <Text style={styles.statValue}>{s.value}</Text>
                            <Text style={styles.statLabel}>{s.label}</Text>
                        </LinearGradient>
                    ))}
                </View>

                {/* Player details */}
                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.detailsCard}>
                    {[
                        { label: 'Age', value: `${player.age} years` },
                        { label: 'Favourite Team', value: `🏆 ${player.favouriteTeam}` },
                        { label: 'Strength', value: `${player.strength}/10 ⚡` },
                    ].map((d, i) => (
                        <View key={d.label} style={[styles.detailRow, i > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 12, marginTop: 12 }]}>
                            <Text style={styles.detailLabel}>{d.label}</Text>
                            <Text style={styles.detailValue}>{d.value}</Text>
                        </View>
                    ))}
                </LinearGradient>

                {/* Action buttons */}
                <View style={styles.actions}>
                    <TouchableOpacity style={styles.actionBtnPrimary}>
                        <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.actionBtnInner}>
                            <Text style={styles.actionBtnTextDark}>+ Add Friend</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionBtnSecondary}>
                        <Text style={styles.actionBtnText}>💬 Message</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    backText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
    onlineIndicator: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: theme.radius.full },
    onlineText: { color: '#fff', fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    scroll: { paddingHorizontal: 20, gap: 16 },
    heroSection: { alignItems: 'center', paddingVertical: 16 },
    heroAvatar: { fontSize: 80, marginBottom: 12 },
    heroName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 26 },
    heroUsername: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 4 },
    heroBadges: { flexDirection: 'row', gap: 12, marginTop: 12, flexWrap: 'wrap', justifyContent: 'center' },
    heroBadge: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13, backgroundColor: theme.colors.primary + '22', paddingHorizontal: 12, paddingVertical: 4, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.primary + '44' },
    badgesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, justifyContent: 'center' },
    badge: { backgroundColor: theme.colors.accent + '22', paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.accent + '44' },
    badgeText: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    ratingCard: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.border },
    ratingMainRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 16 },
    ratingNumber: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 52 },
    ratingStars: { fontSize: 16 },
    ratingCount: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 4 },
    ratingCategories: { flexDirection: 'row', justifyContent: 'space-around', paddingTop: 14, borderTopWidth: 1, borderTopColor: theme.colors.border },
    ratingCatItem: { alignItems: 'center', gap: 4 },
    ratingCatLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    ratingCatStars: { fontSize: 12 },
    ratingCatVal: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 13 },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    statCard: { flex: 1, minWidth: '45%', borderRadius: theme.radius.lg, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
    statEmoji: { fontSize: 24, marginBottom: 8 },
    statValue: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 24 },
    statLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
    detailsCard: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.border },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    detailLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 13 },
    detailValue: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    actions: { gap: 12 },
    actionBtnPrimary: { borderRadius: theme.radius.lg, overflow: 'hidden' },
    actionBtnInner: { paddingVertical: 16, alignItems: 'center' },
    actionBtnTextDark: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 16 },
    actionBtnSecondary: { backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
    actionBtnText: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
});
