import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { theme } from '../../src/theme';
import { mockTeams, Player } from '../../src/data/mockData';

const { width } = Dimensions.get('window');

// Simplified 2D pitch view
function FootballPitch({ players }: { players: Player[] }) {
    const positions: Record<string, { top: string; left: string }> = {
        GK: { top: '88%', left: '50%' },
        CB: { top: '70%', left: '35%' },
        LB: { top: '70%', left: '15%' },
        RB: { top: '70%', left: '85%' },
        CDM: { top: '54%', left: '50%' },
        CM: { top: '42%', left: '30%' },
        CAM: { top: '30%', left: '50%' },
        LW: { top: '30%', left: '10%' },
        RW: { top: '30%', left: '90%' },
        ST: { top: '15%', left: '50%' },
    };

    return (
        <View style={styles.pitchContainer}>
            <LinearGradient colors={['#0a4020', '#0f5528', '#0a4020']} style={styles.pitch}>
                {/* Pitch lines */}
                <View style={styles.pitchMidLine} />
                <View style={styles.pitchMidCircle} />
                <View style={styles.pitchTopBox} />
                <View style={styles.pitchBottomBox} />

                {/* Players */}
                {players.map((p, i) => {
                    const pos = positions[p.position] || { top: '50%', left: '50%' };
                    return (
                        <View key={p.id} style={[styles.playerDot, { top: pos.top, left: pos.left }]}>
                            <Text style={styles.playerDotEmoji}>{p.avatar}</Text>
                            <Text style={styles.playerDotName}>{p.name.slice(0, 6)}</Text>
                            <Text style={styles.playerDotPos}>{p.position}</Text>
                        </View>
                    );
                })}
            </LinearGradient>
        </View>
    );
}

export default function TeamDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const team = mockTeams.find(t => t.id === id) ?? mockTeams[0];
    const [showAll, setShowAll] = useState(false);

    const displayPlayers = showAll ? team.players : team.players.slice(0, 4);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <View style={styles.headerActions}>
                    <TouchableOpacity style={styles.chatBtn}>
                        <Text style={styles.chatBtnText}>💬 Chat</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.editBtn}>
                        <Text style={styles.editBtnText}>✏️ Roster</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Team Hero */}
                <View style={styles.teamHero}>
                    <Text style={styles.teamAvatar}>{team.avatar}</Text>
                    <Text style={styles.teamName}>{team.name}</Text>
                    <View style={styles.teamBadges}>
                        <View style={[styles.badge, { borderColor: team.isPublic ? theme.colors.primary : theme.colors.secondary }]}>
                            <Text style={[styles.badgeText, { color: team.isPublic ? theme.colors.primary : theme.colors.secondary }]}>
                                {team.isPublic ? '🌐 Public' : '🔒 Private'}
                            </Text>
                        </View>
                        <View style={[styles.badge, { borderColor: theme.colors.accent }]}>
                            <Text style={[styles.badgeText, { color: theme.colors.accent }]}>⚽ {team.sport}</Text>
                        </View>
                    </View>
                </View>

                {/* Next Match Card */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📅 Next Match</Text>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.nextMatchCard}>
                        <Text style={styles.nextMatchDate}>Sunday, March 3 — 3:00 PM</Text>
                        <Text style={styles.nextMatchTitle}>{team.name} vs Red Dragons</Text>
                        <Text style={styles.nextMatchLoc}>📍 Central Park, Field 5</Text>
                        <TouchableOpacity style={styles.viewMatchBtn} onPress={() => router.push('/match/m1' as any)}>
                            <Text style={styles.viewMatchText}>View Match Details →</Text>
                        </TouchableOpacity>
                    </LinearGradient>
                </View>

                {/* 2D Field View */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🏟️ Team Formation</Text>
                    <FootballPitch players={team.players.slice(0, 6)} />
                </View>

                {/* Roster */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>👥 Team Roster ({team.players.length} players)</Text>
                    {displayPlayers.map((p, i) => (
                        <View key={p.id} style={styles.playerRow}>
                            <Text style={styles.playerRowAvatar}>{p.avatar}</Text>
                            <View style={styles.playerRowInfo}>
                                <View style={styles.playerRowTop}>
                                    <Text style={styles.playerRowName}>{p.name} {p.surname}</Text>
                                    {p.isCaptain && <Text style={styles.captainTag}>👑</Text>}
                                </View>
                                <Text style={styles.playerRowPos}>⚽ {p.position}</Text>
                            </View>
                            <View style={styles.playerRowRight}>
                                <Text style={styles.playerRowRating}>⭐ {p.rating}</Text>
                                <View style={styles.strengthBars}>
                                    {Array.from({ length: 5 }).map((_, si) => (
                                        <View key={si} style={[styles.strengthDot, { backgroundColor: si < Math.round(p.strength / 2) ? theme.colors.primary : theme.colors.border }]} />
                                    ))}
                                </View>
                            </View>
                        </View>
                    ))}
                    {!showAll && team.players.length > 4 && (
                        <TouchableOpacity style={styles.showMoreBtn} onPress={() => setShowAll(true)}>
                            <Text style={styles.showMoreText}>↓ {team.players.length - 4} more players. Scroll to see all</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* Captain Tools */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>👑 Captain Tools</Text>
                    <View style={styles.captainTools}>
                        {[
                            { icon: '✏️', label: 'Edit Roster' },
                            { icon: '📍', label: 'Assign Positions' },
                            { icon: '🚫', label: 'Remove Player' },
                            { icon: '👑', label: 'Promote to Captain' },
                        ].map((tool, i) => (
                            <TouchableOpacity key={i} style={styles.captainTool}>
                                <Text style={styles.captainToolIcon}>{tool.icon}</Text>
                                <Text style={styles.captainToolLabel}>{tool.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Team Stats */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📊 Team Stats</Text>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.statsCard}>
                        {[
                            { icon: '🏆', label: 'Matches Played', value: team.matchesPlayed },
                            { icon: '✅', label: 'Wins', value: `${team.wins} (${Math.round((team.wins / team.matchesPlayed) * 100)}% win rate)` },
                            { icon: '❌', label: 'Losses', value: team.losses },
                            { icon: '⚽', label: 'Goals Scored', value: team.goalsScored },
                            { icon: '🛡️', label: 'Goals Against', value: team.goalsAgainst },
                        ].map((s, i) => (
                            <View key={i} style={[styles.statRow, i > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 10, marginTop: 10 }]}>
                                <Text style={styles.statRowLabel}>{s.icon} {s.label}</Text>
                                <Text style={styles.statRowValue}>{s.value}</Text>
                            </View>
                        ))}
                    </LinearGradient>
                </View>

                {/* Match Buttons */}
                <View style={styles.matchButtons}>
                    <TouchableOpacity style={styles.matchHistBtn}>
                        <Text style={styles.matchHistText}>📅 Past Matches</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.matchHistBtn}>
                        <Text style={styles.matchHistText}>🗓️ Future Matches</Text>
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
    backBtn: { padding: 8 },
    backText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
    headerActions: { flexDirection: 'row', gap: 10 },
    chatBtn: { backgroundColor: theme.colors.secondary + '22', paddingHorizontal: 14, paddingVertical: 8, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.secondary },
    chatBtnText: { color: theme.colors.secondary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    editBtn: { backgroundColor: theme.colors.accent + '22', paddingHorizontal: 14, paddingVertical: 8, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.accent },
    editBtnText: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    scroll: { paddingHorizontal: 20 },
    teamHero: { alignItems: 'center', paddingVertical: 24 },
    teamAvatar: { fontSize: 72, marginBottom: 12 },
    teamName: { color: theme.colors.text, fontFamily: 'Inter_900Black', fontSize: 30, textAlign: 'center' },
    teamBadges: { flexDirection: 'row', gap: 12, marginTop: 10 },
    badge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: theme.radius.full, borderWidth: 1, backgroundColor: 'rgba(255,255,255,0.05)' },
    badgeText: { fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    section: { marginBottom: 24 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17, marginBottom: 12 },
    nextMatchCard: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.primary + '33' },
    nextMatchDate: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 14, marginBottom: 6 },
    nextMatchTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18, marginBottom: 4 },
    nextMatchLoc: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, marginBottom: 14 },
    viewMatchBtn: { backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary + '44' },
    viewMatchText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    pitchContainer: { borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 2, borderColor: '#2d5a3d' },
    pitch: { height: 280, position: 'relative' },
    pitchMidLine: { position: 'absolute', top: '50%', left: 0, right: 0, height: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
    pitchMidCircle: { position: 'absolute', top: '35%', left: '35%', width: '30%', height: '30%', borderRadius: 999, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
    pitchTopBox: { position: 'absolute', top: 0, left: '25%', width: '50%', height: '20%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderTopWidth: 0 },
    pitchBottomBox: { position: 'absolute', bottom: 0, left: '25%', width: '50%', height: '20%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderBottomWidth: 0 },
    playerDot: { position: 'absolute', alignItems: 'center', transform: [{ translateX: -20 }, { translateY: -20 }] },
    playerDotEmoji: { fontSize: 18 },
    playerDotName: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 9, textShadowColor: '#000', textShadowRadius: 4, textShadowOffset: { width: 0, height: 1 } },
    playerDotPos: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 8 },
    playerRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.card, borderRadius: theme.radius.md, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: theme.colors.border, gap: 12 },
    playerRowAvatar: { fontSize: 30, width: 40, textAlign: 'center' },
    playerRowInfo: { flex: 1 },
    playerRowTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    playerRowName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    captainTag: { fontSize: 14 },
    playerRowPos: { color: theme.colors.primary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    playerRowRight: { alignItems: 'flex-end', gap: 6 },
    playerRowRating: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    strengthBars: { flexDirection: 'row', gap: 3 },
    strengthDot: { width: 8, height: 8, borderRadius: 4 },
    showMoreBtn: { backgroundColor: theme.colors.primary + '11', borderRadius: theme.radius.md, paddingVertical: 12, alignItems: 'center', marginTop: 4, borderWidth: 1, borderColor: theme.colors.primary + '33' },
    showMoreText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    captainTools: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    captainTool: { flex: 1, minWidth: (width - 58) / 2, backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 16, alignItems: 'center', gap: 8, borderWidth: 1, borderColor: theme.colors.border },
    captainToolIcon: { fontSize: 24 },
    captainToolLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 12, textAlign: 'center' },
    statsCard: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.border },
    statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    statRowLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 14 },
    statRowValue: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
    matchButtons: { flexDirection: 'row', gap: 12, marginBottom: 24 },
    matchHistBtn: { flex: 1, backgroundColor: theme.colors.card, borderRadius: theme.radius.md, paddingVertical: 12, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
    matchHistText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
});
