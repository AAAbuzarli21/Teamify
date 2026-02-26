import React from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { theme } from '../../src/theme';
import { mockMatches, mockPlayers } from '../../src/data/mockData';

export default function MatchDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const match = mockMatches.find(m => m.id === id) ?? mockMatches[0];

    const COMMENTS = [
        { name: 'Alex Martinez', avatar: '😎', rating: 5, text: 'Great game! Field was perfect and everyone played fair.', time: '2 days ago' },
        { name: 'Sarah Rodriguez', avatar: '⚡', rating: 5, text: 'Loved the match! Mike organized it perfectly.', time: '2 days ago' },
        { name: 'Carlos Diaz', avatar: '🎯', rating: 4, text: 'Good game overall, need to work on defense.', time: '3 days ago' },
    ];

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                {!match.isCompleted && (
                    <TouchableOpacity style={styles.reviewBtn} onPress={() => router.push('/match/review' as any)}>
                        <Text style={styles.reviewBtnText}>⭐ Review</Text>
                    </TouchableOpacity>
                )}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Match Hero */}
                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.matchHero}>
                    <Text style={styles.matchSport}>⚽ {match.sport}</Text>
                    <Text style={styles.matchTitle}>{match.title}</Text>
                    <Text style={styles.matchDate}>📅 {match.date} · 🕐 {match.time}</Text>
                    <Text style={styles.matchLocation}>📍 {match.location}</Text>

                    {/* Score */}
                    <View style={styles.scoreRow}>
                        <Text style={styles.teamName}>{match.teamA}</Text>
                        {match.isCompleted ? (
                            <View style={styles.scoreBox}>
                                <Text style={styles.scoreNum}>{match.teamAScore}</Text>
                                <Text style={styles.scoreSep}>:</Text>
                                <Text style={styles.scoreNum}>{match.teamBScore}</Text>
                            </View>
                        ) : (
                            <View style={styles.vsBox}>
                                <Text style={styles.vsText}>VS</Text>
                                <View style={[styles.publicBadge, { borderColor: match.isPublic ? theme.colors.primary : theme.colors.secondary }]}>
                                    <Text style={[styles.publicBadgeText, { color: match.isPublic ? theme.colors.primary : theme.colors.secondary }]}>
                                        {match.isPublic ? '🌐 Public' : '🔒 Private'}
                                    </Text>
                                </View>
                            </View>
                        )}
                        <Text style={[styles.teamName, { textAlign: 'right' }]}>{match.teamB}</Text>
                    </View>

                    {match.isCompleted && (
                        <View style={[styles.resultBanner, { backgroundColor: (match.teamAScore ?? 0) > (match.teamBScore ?? 0) ? theme.colors.primary + '22' : theme.colors.red + '22' }]}>
                            <Text style={[styles.resultText, { color: (match.teamAScore ?? 0) > (match.teamBScore ?? 0) ? theme.colors.primary : theme.colors.red }]}>
                                {(match.teamAScore ?? 0) > (match.teamBScore ?? 0) ? '🏆 You Won!' : (match.teamAScore ?? 0) === (match.teamBScore ?? 0) ? '🤝 Draw!' : '😔 You Lost'}
                            </Text>
                        </View>
                    )}
                </LinearGradient>

                {/* Players attending */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>👥 Players ({match.players.length})</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View style={{ flexDirection: 'row', gap: 10, paddingBottom: 4 }}>
                            {mockPlayers.slice(0, 5).map(p => (
                                <TouchableOpacity key={p.id} style={styles.playerBubble} onPress={() => router.push(`/player/${p.id}` as any)}>
                                    <Text style={styles.playerBubbleAvatar}>{p.avatar}</Text>
                                    <Text style={styles.playerBubbleName}>{p.name}</Text>
                                    <Text style={styles.playerBubblePos}>{p.position}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>
                </View>

                {/* Average ratings (completed only) */}
                {match.isCompleted && match.avgRating && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>⭐ Average Rating</Text>
                        <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.avgRatingCard}>
                            <View style={styles.avgRatingMain}>
                                <Text style={styles.avgRatingNum}>{match.avgRating}</Text>
                                <View>
                                    <Text style={styles.avgStars}>{Array.from({ length: 5 }).map((_, i) => i < Math.round(match.avgRating!) ? '⭐' : '☆').join('')}</Text>
                                    <Text style={styles.avgRatingCount}>23 reviews</Text>
                                </View>
                            </View>
                            {[
                                { label: 'Organization', value: 4.9 },
                                { label: 'Venue Quality', value: 4.6 },
                                { label: 'Fair Play', value: 5.0 },
                            ].map(r => (
                                <View key={r.label} style={styles.avgDetailRow}>
                                    <Text style={styles.avgDetailLabel}>{r.label}</Text>
                                    <Text style={styles.avgDetailStars}>{Array.from({ length: 5 }).map((_, i) => i < Math.round(r.value) ? '⭐' : '☆').join('')}</Text>
                                    <Text style={styles.avgDetailVal}>{r.value}</Text>
                                </View>
                            ))}
                        </LinearGradient>
                    </View>
                )}

                {/* Comments */}
                {match.isCompleted && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📝 Comments ({COMMENTS.length})</Text>
                        {COMMENTS.map((c, i) => (
                            <View key={i} style={styles.commentCard}>
                                <View style={styles.commentTop}>
                                    <Text style={styles.commentAvatar}>{c.avatar}</Text>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.commentName}>{c.name}</Text>
                                        <Text style={styles.commentStars}>{Array.from({ length: 5 }).map((_, si) => si < c.rating ? '⭐' : '☆').join('')}</Text>
                                    </View>
                                    <Text style={styles.commentTime}>{c.time}</Text>
                                </View>
                                <Text style={styles.commentText}>"{c.text}"</Text>
                            </View>
                        ))}
                        <TouchableOpacity style={styles.viewAllBtn}>
                            <Text style={styles.viewAllText}>View All Reviews →</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {!match.isCompleted && (
                    <TouchableOpacity style={styles.joinBtn}>
                        <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.joinBtnInner}>
                            <Text style={styles.joinBtnText}>✅ I'm Coming!</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                )}

                <View style={{ height: 80 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    backText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
    reviewBtn: { backgroundColor: theme.colors.accent + '22', paddingHorizontal: 16, paddingVertical: 8, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.accent },
    reviewBtnText: { color: theme.colors.accent, fontFamily: 'Inter_700Bold', fontSize: 13 },
    scroll: { paddingHorizontal: 20 },
    matchHero: { borderRadius: theme.radius.xl, padding: 20, marginBottom: 24, borderWidth: 1, borderColor: theme.colors.border },
    matchSport: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13, marginBottom: 4 },
    matchTitle: { color: theme.colors.text, fontFamily: 'Inter_900Black', fontSize: 24, marginBottom: 8 },
    matchDate: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, marginBottom: 4 },
    matchLocation: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, marginBottom: 20 },
    scoreRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTopWidth: 1, borderTopColor: theme.colors.border },
    teamName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15, flex: 1 },
    scoreBox: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 },
    scoreNum: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 36 },
    scoreSep: { color: theme.colors.textMuted, fontFamily: 'Inter_900Black', fontSize: 28, paddingHorizontal: 6 },
    vsBox: { alignItems: 'center', gap: 8 },
    vsText: { color: theme.colors.textMuted, fontFamily: 'Inter_900Black', fontSize: 20, paddingHorizontal: 16 },
    publicBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.full, borderWidth: 1 },
    publicBadgeText: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    resultBanner: { marginTop: 16, borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center' },
    resultText: { fontFamily: 'Inter_700Bold', fontSize: 16 },
    section: { marginBottom: 24 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17, marginBottom: 12 },
    playerBubble: { alignItems: 'center', backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 12, width: 72, gap: 4, borderWidth: 1, borderColor: theme.colors.border },
    playerBubbleAvatar: { fontSize: 26 },
    playerBubbleName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 10, textAlign: 'center' },
    playerBubblePos: { color: theme.colors.primary, fontFamily: 'Inter_400Regular', fontSize: 9 },
    avgRatingCard: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.border },
    avgRatingMain: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 16 },
    avgRatingNum: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 48 },
    avgStars: { fontSize: 16 },
    avgRatingCount: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 4 },
    avgDetailRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: theme.colors.border, gap: 12 },
    avgDetailLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, flex: 1 },
    avgDetailStars: { fontSize: 13 },
    avgDetailVal: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 13, width: 30, textAlign: 'right' },
    commentCard: { backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: theme.colors.border },
    commentTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
    commentAvatar: { fontSize: 26 },
    commentName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
    commentStars: { fontSize: 12, marginTop: 2 },
    commentTime: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11 },
    commentText: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, fontStyle: 'italic' },
    viewAllBtn: { backgroundColor: theme.colors.primary + '11', borderRadius: theme.radius.md, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary + '33' },
    viewAllText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    joinBtn: { borderRadius: theme.radius.lg, overflow: 'hidden', marginBottom: 24 },
    joinBtnInner: { paddingVertical: 18, alignItems: 'center' },
    joinBtnText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 17 },
});
