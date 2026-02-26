import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { mockPlayers } from '../../src/data/mockData';

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
    return (
        <View style={styles.starPicker}>
            {[1, 2, 3, 4, 5].map(s => (
                <TouchableOpacity key={s} onPress={() => onChange(s)}>
                    <Text style={[styles.starBtn, { opacity: s <= value ? 1 : 0.25 }]}>⭐</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

interface MatchRatings {
    overall: number;
    organization: number;
    venue: number;
    fairPlay: number;
}

interface PlayerRating {
    skill: number;
    teamwork: number;
    attitude: number;
    wouldPlayAgain: boolean;
}

export default function ReviewScreen() {
    const router = useRouter();
    const [submitted, setSubmitted] = useState(false);

    const [matchRatings, setMatchRatings] = useState<MatchRatings>({ overall: 0, organization: 0, venue: 0, fairPlay: 0 });
    const [playerRatings, setPlayerRatings] = useState<Record<string, PlayerRating>>(
        Object.fromEntries(mockPlayers.slice(0, 4).map(p => [p.id, { skill: 0, teamwork: 0, attitude: 0, wouldPlayAgain: true }]))
    );

    const updateMatchRating = (key: keyof MatchRatings, value: number) => {
        setMatchRatings(prev => ({ ...prev, [key]: value }));
    };

    const updatePlayerRating = (playerId: string, key: keyof PlayerRating, value: number | boolean) => {
        setPlayerRatings(prev => ({ ...prev, [playerId]: { ...prev[playerId], [key]: value } }));
    };

    const handleSubmit = () => {
        setSubmitted(true);
        setTimeout(() => router.back(), 2000);
    };

    if (submitted) {
        return (
            <LinearGradient colors={['#050810', '#0a0e1a']} style={styles.successContainer}>
                <Text style={styles.successEmoji}>✅</Text>
                <Text style={styles.successTitle}>Reviews Saved!</Text>
                <Text style={styles.successSub}>Other players' ratings are being updated...</Text>
            </LinearGradient>
        );
    }

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.cancelText}>← Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Review Match</Text>
                <View style={{ width: 60 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Match info */}
                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.matchInfoCard}>
                    <Text style={styles.matchInfoTitle}>Sunday Football — Feb 28</Text>
                    <Text style={styles.matchInfoScore}>Team A: 5 vs Team B: 3</Text>
                    <Text style={styles.matchInfoResult}>🏆 You Won!</Text>
                </LinearGradient>

                {/* Match Ratings */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Rate the Match</Text>
                    {[
                        { key: 'overall', label: 'Overall Experience', hint: 'Tap to rate 1-5' },
                        { key: 'organization', label: 'Organization', hint: 'How well was it organized?' },
                        { key: 'venue', label: 'Venue Quality', hint: 'Was the field/court good?' },
                        { key: 'fairPlay', label: 'Fair Play', hint: 'Everyone played fair?' },
                    ].map(r => (
                        <View key={r.key} style={styles.ratingItem}>
                            <View>
                                <Text style={styles.ratingLabel}>{r.label}</Text>
                                <Text style={styles.ratingHint}>{r.hint}</Text>
                            </View>
                            <StarPicker
                                value={matchRatings[r.key as keyof MatchRatings]}
                                onChange={v => updateMatchRating(r.key as keyof MatchRatings, v)}
                            />
                        </View>
                    ))}
                </View>

                {/* Rate Teammates */}
                <View style={styles.section}>
                    <TouchableOpacity style={styles.rateTeammatesHeader}>
                        <Text style={styles.sectionTitle}>⬆️ Rate Your Teammates</Text>
                    </TouchableOpacity>

                    {mockPlayers.slice(0, 4).map(p => (
                        <LinearGradient key={p.id} colors={['#1a2235', '#0f1929']} style={styles.playerReviewCard}>
                            <View style={styles.playerReviewTop}>
                                <Text style={styles.playerReviewAvatar}>{p.avatar}</Text>
                                <View>
                                    <Text style={styles.playerReviewName}>{p.name} {p.surname}</Text>
                                    {p.isCaptain && <Text style={styles.captainLabel}>👑 Captain</Text>}
                                </View>
                            </View>
                            {[
                                { key: 'skill', label: 'Skill' },
                                { key: 'teamwork', label: 'Teamwork' },
                                { key: 'attitude', label: 'Attitude' },
                            ].map(r => (
                                <View key={r.key} style={styles.playerRatingRow}>
                                    <Text style={styles.playerRatingLabel}>{r.label}</Text>
                                    <StarPicker
                                        value={playerRatings[p.id]?.[r.key as 'skill' | 'teamwork' | 'attitude'] ?? 0}
                                        onChange={v => updatePlayerRating(p.id, r.key as keyof PlayerRating, v)}
                                    />
                                </View>
                            ))}
                            <View style={styles.wouldPlayRow}>
                                <Text style={styles.playerRatingLabel}>Would play again?</Text>
                                <View style={styles.wouldPlayBtns}>
                                    <TouchableOpacity
                                        style={[styles.wouldPlayBtn, playerRatings[p.id]?.wouldPlayAgain && styles.wouldPlayBtnActive]}
                                        onPress={() => updatePlayerRating(p.id, 'wouldPlayAgain', true)}
                                    >
                                        <Text style={[styles.wouldPlayText, playerRatings[p.id]?.wouldPlayAgain && { color: theme.colors.primary }]}>✅ Yes</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={[styles.wouldPlayBtn, !playerRatings[p.id]?.wouldPlayAgain && styles.wouldPlayBtnNo]}
                                        onPress={() => updatePlayerRating(p.id, 'wouldPlayAgain', false)}
                                    >
                                        <Text style={[styles.wouldPlayText, !playerRatings[p.id]?.wouldPlayAgain && { color: theme.colors.red }]}>❌ No</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </LinearGradient>
                    ))}
                </View>

                <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                    <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.submitBtnInner}>
                        <Text style={styles.submitText}>Submit Reviews</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={{ height: 60 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    cancelText: { color: theme.colors.red, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17 },
    scroll: { paddingHorizontal: 20, paddingBottom: 40 },
    matchInfoCard: { borderRadius: theme.radius.lg, padding: 18, marginBottom: 24, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary + '33' },
    matchInfoTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17, marginBottom: 4 },
    matchInfoScore: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 14, marginBottom: 6 },
    matchInfoResult: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 16 },
    section: { marginBottom: 28 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18, marginBottom: 14 },
    ratingItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    ratingLabel: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    ratingHint: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    starPicker: { flexDirection: 'row', gap: 4 },
    starBtn: { fontSize: 24 },
    rateTeammatesHeader: { marginBottom: 14 },
    playerReviewCard: { borderRadius: theme.radius.lg, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: theme.colors.border },
    playerReviewTop: { flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 14 },
    playerReviewAvatar: { fontSize: 34 },
    playerReviewName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    captainLabel: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 12, marginTop: 2 },
    playerRatingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderTopWidth: 1, borderTopColor: theme.colors.border },
    playerRatingLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13 },
    wouldPlayRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTopWidth: 1, borderTopColor: theme.colors.border },
    wouldPlayBtns: { flexDirection: 'row', gap: 8 },
    wouldPlayBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border },
    wouldPlayBtnActive: { borderColor: theme.colors.primary, backgroundColor: theme.colors.primary + '22' },
    wouldPlayBtnNo: { borderColor: theme.colors.red, backgroundColor: theme.colors.red + '22' },
    wouldPlayText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    submitBtn: { borderRadius: theme.radius.lg, overflow: 'hidden' },
    submitBtnInner: { paddingVertical: 18, alignItems: 'center' },
    submitText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 17 },
    successContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
    successEmoji: { fontSize: 72 },
    successTitle: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 30 },
    successSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 15, textAlign: 'center', paddingHorizontal: 40 },
});
