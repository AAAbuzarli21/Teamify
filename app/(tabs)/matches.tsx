import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { mockMatches, Match } from '../../src/data/mockData';

function MatchCard({ match }: { match: Match }) {
    const router = useRouter();
    const won = (match.teamAScore ?? 0) > (match.teamBScore ?? 0);
    const draw = match.teamAScore === match.teamBScore;

    return (
        <TouchableOpacity style={styles.matchCard} onPress={() => router.push(`/match/${match.id}` as any)} activeOpacity={0.8}>
            <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.matchCardInner}>
                <View style={styles.matchTop}>
                    <View>
                        <Text style={styles.matchDate}>📅 {match.date}</Text>
                        <Text style={styles.matchTitle}>{match.title}</Text>
                        <Text style={styles.matchLocation}>📍 {match.location}</Text>
                    </View>
                    {match.isCompleted ? (
                        <View style={[styles.resultBadge, { backgroundColor: won ? theme.colors.primary + '22' : draw ? theme.colors.accent + '22' : theme.colors.red + '22', borderColor: won ? theme.colors.primary : draw ? theme.colors.accent : theme.colors.red }]}>
                            <Text style={[styles.resultText, { color: won ? theme.colors.primary : draw ? theme.colors.accent : theme.colors.red }]}>
                                {won ? '✅ Won' : draw ? '🤝 Draw' : '❌ Lost'}
                            </Text>
                        </View>
                    ) : (
                        <View style={[styles.resultBadge, { backgroundColor: theme.colors.accentBlue + '22', borderColor: theme.colors.accentBlue }]}>
                            <Text style={[styles.resultText, { color: theme.colors.accentBlue }]}>🗓️ Upcoming</Text>
                        </View>
                    )}
                </View>

                {/* Score */}
                <View style={styles.scoreRow}>
                    <Text style={styles.teamName}>{match.teamA}</Text>
                    {match.isCompleted ? (
                        <View style={styles.scoreBox}>
                            <Text style={styles.score}>{match.teamAScore}</Text>
                            <Text style={styles.scoreDivider}> : </Text>
                            <Text style={styles.score}>{match.teamBScore}</Text>
                        </View>
                    ) : (
                        <Text style={styles.vsText}>VS</Text>
                    )}
                    <Text style={[styles.teamName, { textAlign: 'right' }]}>{match.teamB}</Text>
                </View>

                {match.isCompleted && (
                    <View style={styles.matchBottom}>
                        {match.avgRating && (
                            <Text style={styles.matchRating}>⭐ {match.avgRating} avg rating</Text>
                        )}
                        {!match.reviewed ? (
                            <TouchableOpacity
                                style={styles.reviewBtn}
                                onPress={() => router.push('/match/review' as any)}
                            >
                                <Text style={styles.reviewBtnText}>⭐ Review This Match</Text>
                            </TouchableOpacity>
                        ) : (
                            <View style={styles.reviewedBadge}>
                                <Text style={styles.reviewedText}>✅ Reviewed</Text>
                            </View>
                        )}
                    </View>
                )}

                {!match.isCompleted && (
                    <View style={styles.matchBottom}>
                        <Text style={styles.matchTime}>🕐 {match.time}</Text>
                        <TouchableOpacity style={styles.viewBtn} onPress={() => router.push(`/match/${match.id}` as any)}>
                            <Text style={styles.viewBtnText}>View Details →</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
}

export default function MatchesScreen() {
    const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');
    const matches = mockMatches.filter(m => activeTab === 'upcoming' ? !m.isCompleted : m.isCompleted);

    const pendingReviews = mockMatches.filter(m => m.isCompleted && !m.reviewed).length;

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>⚽ Matches</Text>
                    {pendingReviews > 0 && (
                        <Text style={styles.reviewPrompt}>⭐ {pendingReviews} match{pendingReviews > 1 ? 'es' : ''} waiting for review</Text>
                    )}
                </View>
            </View>

            <View style={styles.subtabs}>
                {(['upcoming', 'completed'] as const).map(t => (
                    <TouchableOpacity
                        key={t}
                        style={[styles.subtab, activeTab === t && styles.subtabActive]}
                        onPress={() => setActiveTab(t)}
                    >
                        <Text style={[styles.subtabText, activeTab === t && styles.subtabTextActive]}>
                            {t === 'upcoming' ? '🗓️ Upcoming' : '🏆 Completed'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
                {matches.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>{activeTab === 'upcoming' ? '📅' : '🏆'}</Text>
                        <Text style={styles.emptyText}>No {activeTab} matches</Text>
                    </View>
                ) : (
                    matches.map(m => <MatchCard key={m.id} match={m} />)
                )}
                <View style={{ height: 100 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 26 },
    reviewPrompt: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 13, marginTop: 4 },
    subtabs: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 16, backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 4, borderWidth: 1, borderColor: theme.colors.border },
    subtab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: theme.radius.md },
    subtabActive: { backgroundColor: theme.colors.primary + '22' },
    subtabText: { color: theme.colors.textMuted, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    subtabTextActive: { color: theme.colors.primary },
    list: { paddingHorizontal: 20, gap: 14 },
    matchCard: { borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    matchCardInner: { padding: 16 },
    matchTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
    matchDate: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginBottom: 2 },
    matchTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17 },
    matchLocation: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    resultBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: theme.radius.full, borderWidth: 1 },
    resultText: { fontFamily: 'Inter_700Bold', fontSize: 12 },
    scoreRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border, marginBottom: 12 },
    teamName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 14, flex: 1 },
    scoreBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
    score: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 28 },
    scoreDivider: { color: theme.colors.textMuted, fontFamily: 'Inter_900Black', fontSize: 22 },
    vsText: { color: theme.colors.textMuted, fontFamily: 'Inter_900Black', fontSize: 16, paddingHorizontal: 16 },
    matchBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    matchRating: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    reviewBtn: { backgroundColor: theme.colors.accent + '22', borderRadius: theme.radius.full, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1, borderColor: theme.colors.accent },
    reviewBtnText: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    reviewedBadge: { backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.full, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1, borderColor: theme.colors.primary + '44' },
    reviewedText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    matchTime: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13 },
    viewBtn: { backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.full, paddingHorizontal: 14, paddingVertical: 7, borderWidth: 1, borderColor: theme.colors.primary + '44' },
    viewBtnText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    emptyState: { alignItems: 'center', paddingTop: 80 },
    emptyEmoji: { fontSize: 52, marginBottom: 14 },
    emptyText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
});
