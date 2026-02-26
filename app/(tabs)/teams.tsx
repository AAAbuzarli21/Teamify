import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { theme } from '../../src/theme';
import { Team } from '../../src/data/mockData';

function TeamCard({ team, isCaptain }: { team: Team; isCaptain: boolean }) {
    const router = useRouter();
    return (
        <TouchableOpacity style={styles.teamCard} onPress={() => router.push(`/team/${team.id}` as any)} activeOpacity={0.8}>
            <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.teamCardInner}>
                <View style={styles.teamTop}>
                    <Text style={styles.teamAvatar}>{team.avatar}</Text>
                    <View style={styles.teamInfo}>
                        <Text style={styles.teamName}>{team.name}</Text>
                        <View style={styles.teamBadges}>
                            <View style={[styles.badge, { backgroundColor: team.isPublic ? theme.colors.primary + '22' : theme.colors.secondary + '22', borderColor: team.isPublic ? theme.colors.primary : theme.colors.secondary }]}>
                                <Text style={[styles.badgeText, { color: team.isPublic ? theme.colors.primary : theme.colors.secondary }]}>{team.isPublic ? '🌐 Public' : '🔒 Private'}</Text>
                            </View>
                            {isCaptain && (
                                <View style={[styles.badge, { backgroundColor: theme.colors.accent + '22', borderColor: theme.colors.accent }]}>
                                    <Text style={[styles.badgeText, { color: theme.colors.accent }]}>👑 Captain</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </View>

                <View style={styles.teamStats}>
                    <View style={styles.teamStatItem}>
                        <Text style={styles.teamStatNum}>{team.players.length}</Text>
                        <Text style={styles.teamStatLabel}>Players</Text>
                    </View>
                    <View style={styles.teamStatItem}>
                        <Text style={[styles.teamStatNum, { color: theme.colors.primary }]}>{team.wins}</Text>
                        <Text style={styles.teamStatLabel}>Wins</Text>
                    </View>
                    <View style={styles.teamStatItem}>
                        <Text style={[styles.teamStatNum, { color: theme.colors.red }]}>{team.losses}</Text>
                        <Text style={styles.teamStatLabel}>Losses</Text>
                    </View>
                    <View style={styles.teamStatItem}>
                        <Text style={styles.teamStatNum}>{team.matchesPlayed}</Text>
                        <Text style={styles.teamStatLabel}>Matches</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.viewTeamBtn} onPress={() => router.push(`/team/${team.id}` as any)}>
                    <Text style={styles.viewTeamText}>View Team →</Text>
                </TouchableOpacity>
            </LinearGradient>
        </TouchableOpacity>
    );
}

export default function TeamsScreen() {
    const { teams, currentUser } = useApp();
    const router = useRouter();
    const [filter, setFilter] = useState<'active' | 'past'>('active');

    const filtered = teams.filter(t => filter === 'active' ? t.isActive : !t.isActive);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>👥 Teams</Text>
                    <Text style={styles.headerSub}>{teams.length} teams · {teams.filter(t => t.isActive).length} active</Text>
                </View>
                <TouchableOpacity style={styles.createBtn} onPress={() => router.push('/team/create' as any)}>
                    <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.createBtnInner}>
                        <Text style={styles.createBtnText}>+ Create</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* Filter Tabs */}
            <View style={styles.filterRow}>
                {(['active', 'past'] as const).map(f => (
                    <TouchableOpacity
                        key={f}
                        style={[styles.filterTab, filter === f && styles.filterTabActive]}
                        onPress={() => setFilter(f)}
                    >
                        <Text style={[styles.filterTabText, filter === f && styles.filterTabTextActive]}>
                            {f === 'active' ? '🟢 Active Teams' : '📦 Past Teams'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
                {filtered.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>{filter === 'active' ? '🏟️' : '📦'}</Text>
                        <Text style={styles.emptyText}>No {filter} teams</Text>
                        {filter === 'active' && (
                            <TouchableOpacity style={styles.emptyCreateBtn} onPress={() => router.push('/team/create' as any)}>
                                <Text style={styles.emptyCreateText}>Create your first team</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                ) : (
                    filtered.map(t => (
                        <TeamCard key={t.id} team={t} isCaptain={t.captainId === currentUser.id} />
                    ))
                )}

                {/* Divide Teams button */}
                <TouchableOpacity style={styles.divideBtn} onPress={() => router.push('/team/divide' as any)}>
                    <LinearGradient colors={[theme.colors.secondary + '33', theme.colors.secondary + '11']} style={styles.divideBtnInner}>
                        <Text style={styles.divideIcon}>⚖️</Text>
                        <View>
                            <Text style={styles.divideBtnTitle}>Divide Teams</Text>
                            <Text style={styles.divideBtnSub}>Split players into Team A & Team B</Text>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
                <View style={{ height: 32 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 26 },
    headerSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 2 },
    createBtn: { borderRadius: theme.radius.full, overflow: 'hidden' },
    createBtnInner: { paddingHorizontal: 18, paddingVertical: 10 },
    createBtnText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 14 },
    filterRow: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 16, backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 4, borderWidth: 1, borderColor: theme.colors.border },
    filterTab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: theme.radius.md },
    filterTabActive: { backgroundColor: theme.colors.primary + '22' },
    filterTabText: { color: theme.colors.textMuted, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    filterTabTextActive: { color: theme.colors.primary },
    list: { paddingHorizontal: 20, gap: 14 },
    teamCard: { borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    teamCardInner: { padding: 16 },
    teamTop: { flexDirection: 'row', gap: 14, marginBottom: 14 },
    teamAvatar: { fontSize: 44 },
    teamInfo: { flex: 1, justifyContent: 'center' },
    teamName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 },
    teamBadges: { flexDirection: 'row', gap: 8, marginTop: 6, flexWrap: 'wrap' },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: theme.radius.full, borderWidth: 1 },
    badgeText: { fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    teamStats: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border, marginBottom: 14 },
    teamStatItem: { alignItems: 'center' },
    teamStatNum: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 },
    teamStatLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
    viewTeamBtn: { backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary + '44' },
    viewTeamText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    emptyState: { alignItems: 'center', paddingTop: 60, paddingBottom: 32 },
    emptyEmoji: { fontSize: 52, marginBottom: 14 },
    emptyText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
    emptyCreateBtn: { marginTop: 16, backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.full, paddingHorizontal: 24, paddingVertical: 12, borderWidth: 1, borderColor: theme.colors.primary },
    emptyCreateText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 14 },
    divideBtn: { borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.secondary, marginTop: 14 },
    divideBtnInner: { flexDirection: 'row', padding: 18, gap: 16, alignItems: 'center' },
    divideIcon: { fontSize: 36 },
    divideBtnTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 16 },
    divideBtnSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
});
