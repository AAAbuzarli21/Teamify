import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { mockPlayers, Player } from '../../src/data/mockData';

export default function DivideTeamsScreen() {
    const router = useRouter();
    const allPlayers = mockPlayers;
    const [teamA, setTeamA] = useState<Player[]>([]);
    const [teamB, setTeamB] = useState<Player[]>([]);
    const [unassigned, setUnassigned] = useState<Player[]>(allPlayers);

    const assignToTeam = (player: Player, team: 'A' | 'B') => {
        setUnassigned(prev => prev.filter(p => p.id !== player.id));
        if (team === 'A') {
            setTeamA(prev => [...prev, player]);
            setTeamB(prev => prev.filter(p => p.id !== player.id));
        } else {
            setTeamB(prev => [...prev, player]);
            setTeamA(prev => prev.filter(p => p.id !== player.id));
        }
    };

    const unassignPlayer = (player: Player) => {
        setTeamA(prev => prev.filter(p => p.id !== player.id));
        setTeamB(prev => prev.filter(p => p.id !== player.id));
        setUnassigned(prev => [...prev, player]);
    };

    const autoBalance = () => {
        const shuffled = [...allPlayers].sort((a, b) => b.strength - a.strength);
        const a: Player[] = [], b: Player[] = [];
        shuffled.forEach((p, i) => (i % 2 === 0 ? a : b).push(p));
        setTeamA(a); setTeamB(b); setUnassigned([]);
    };

    const PlayerChip = ({ player, source }: { player: Player; source: 'unassigned' | 'A' | 'B' }) => (
        <View style={styles.playerChip}>
            <Text style={styles.chipAvatar}>{player.avatar}</Text>
            <View style={{ flex: 1 }}>
                <Text style={styles.chipName}>{player.name}</Text>
                <Text style={styles.chipPos}>{player.position} · 💪{player.strength}</Text>
            </View>
            {source === 'unassigned' && (
                <View style={styles.assignBtns}>
                    <TouchableOpacity style={[styles.assignBtn, { borderColor: theme.colors.primary }]} onPress={() => assignToTeam(player, 'A')}>
                        <Text style={[styles.assignBtnText, { color: theme.colors.primary }]}>A</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.assignBtn, { borderColor: theme.colors.secondary }]} onPress={() => assignToTeam(player, 'B')}>
                        <Text style={[styles.assignBtnText, { color: theme.colors.secondary }]}>B</Text>
                    </TouchableOpacity>
                </View>
            )}
            {(source === 'A' || source === 'B') && (
                <View style={styles.switchBtns}>
                    <TouchableOpacity style={[styles.assignBtn, { borderColor: source === 'A' ? theme.colors.secondary : theme.colors.primary }]} onPress={() => assignToTeam(player, source === 'A' ? 'B' : 'A')}>
                        <Text style={[styles.assignBtnText, { color: source === 'A' ? theme.colors.secondary : theme.colors.primary }]}>→{source === 'A' ? 'B' : 'A'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.assignBtn, { borderColor: theme.colors.red }]} onPress={() => unassignPlayer(player)}>
                        <Text style={[styles.assignBtnText, { color: theme.colors.red }]}>✕</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );

    const avgStrength = (team: Player[]) => team.length ? (team.reduce((s, p) => s + p.strength, 0) / team.length).toFixed(1) : '—';

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>⚖️ Divide Teams</Text>
                <TouchableOpacity onPress={autoBalance}>
                    <Text style={styles.autoText}>Auto ⚡</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Team columns */}
                <View style={styles.teamsRow}>
                    {/* Team A */}
                    <View style={[styles.teamCol, { borderColor: theme.colors.primary }]}>
                        <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.teamColHeader}>
                            <Text style={[styles.teamColTitle, { color: theme.colors.primary }]}>TEAM A</Text>
                            <Text style={styles.teamColSub}>{teamA.length} players · 💪{avgStrength(teamA)}</Text>
                        </LinearGradient>
                        {teamA.length === 0 ? (
                            <View style={styles.emptyCol}><Text style={styles.emptyColText}>Drag players here</Text></View>
                        ) : (
                            teamA.map(p => <PlayerChip key={p.id} player={p} source="A" />)
                        )}
                    </View>

                    {/* Team B */}
                    <View style={[styles.teamCol, { borderColor: theme.colors.secondary }]}>
                        <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.teamColHeader}>
                            <Text style={[styles.teamColTitle, { color: theme.colors.secondary }]}>TEAM B</Text>
                            <Text style={styles.teamColSub}>{teamB.length} players · 💪{avgStrength(teamB)}</Text>
                        </LinearGradient>
                        {teamB.length === 0 ? (
                            <View style={styles.emptyCol}><Text style={styles.emptyColText}>Drag players here</Text></View>
                        ) : (
                            teamB.map(p => <PlayerChip key={p.id} player={p} source="B" />)
                        )}
                    </View>
                </View>

                {/* Unassigned */}
                {unassigned.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>⬆️ Unassigned Players ({unassigned.length})</Text>
                        {unassigned.map(p => <PlayerChip key={p.id} player={p} source="unassigned" />)}
                    </View>
                )}

                {/* Balance info */}
                {teamA.length > 0 && teamB.length > 0 && (
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.balanceCard}>
                        <Text style={styles.balanceTitle}>⚖️ Balance Score</Text>
                        <View style={styles.balanceRow}>
                            <Text style={[styles.balanceTeam, { color: theme.colors.primary }]}>Team A: 💪{avgStrength(teamA)}</Text>
                            <Text style={styles.balanceVs}>vs</Text>
                            <Text style={[styles.balanceTeam, { color: theme.colors.secondary }]}>Team B: 💪{avgStrength(teamB)}</Text>
                        </View>
                        <Text style={styles.balanceTip}>
                            {Math.abs(parseFloat(avgStrength(teamA)) - parseFloat(avgStrength(teamB))) < 1 ? '✅ Teams are well balanced!' : '⚠️ Consider rebalancing teams'}
                        </Text>
                    </LinearGradient>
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
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17 },
    autoText: { color: theme.colors.accent, fontFamily: 'Inter_700Bold', fontSize: 15 },
    scroll: { paddingHorizontal: 16, gap: 16 },
    teamsRow: { flexDirection: 'row', gap: 10 },
    teamCol: { flex: 1, borderRadius: theme.radius.lg, borderWidth: 2, overflow: 'hidden' },
    teamColHeader: { padding: 12, alignItems: 'center' },
    teamColTitle: { fontFamily: 'Inter_900Black', fontSize: 16, letterSpacing: 2 },
    teamColSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
    emptyCol: { height: 80, alignItems: 'center', justifyContent: 'center' },
    emptyColText: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12 },
    playerChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 8, borderTopWidth: 1, borderTopColor: theme.colors.border, gap: 8 },
    chipAvatar: { fontSize: 18 },
    chipName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    chipPos: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10 },
    assignBtns: { flexDirection: 'row', gap: 4 },
    switchBtns: { flexDirection: 'row', gap: 4 },
    assignBtn: { width: 32, height: 26, borderRadius: 6, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
    assignBtnText: { fontFamily: 'Inter_700Bold', fontSize: 10 },
    section: { gap: 6 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15, marginBottom: 4 },
    balanceCard: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.border, alignItems: 'center', gap: 12 },
    balanceTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 16 },
    balanceRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    balanceTeam: { fontFamily: 'Inter_700Bold', fontSize: 15 },
    balanceVs: { color: theme.colors.textMuted, fontFamily: 'Inter_700Bold', fontSize: 13 },
    balanceTip: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13 },
});
