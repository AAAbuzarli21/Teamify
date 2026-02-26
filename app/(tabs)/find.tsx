import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
    TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { theme } from '../../src/theme';
import { mockPlayers } from '../../src/data/mockData';
import { POSITIONS } from '../../src/data/mockData';

function StarRow({ label, value }: { label: string; value: number }) {
    return (
        <View style={styles.starRow}>
            <Text style={styles.starLabel}>{label}</Text>
            <Text style={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => i < Math.round(value) ? '⭐' : '☆').join('')}
            </Text>
        </View>
    );
}

function PlayerCard({ player, onAdd }: { player: typeof mockPlayers[0]; onAdd: () => void }) {
    const router = useRouter();
    const [requested, setRequested] = useState(false);

    return (
        <View style={styles.playerCard}>
            <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.playerCardInner}>
                <View style={styles.playerTop}>
                    <Text style={styles.playerAvatar}>{player.avatar}</Text>
                    <View style={styles.playerInfo}>
                        <Text style={styles.playerName}>{player.name} {player.surname}</Text>
                        <Text style={styles.playerUsername}>@{player.playerName}</Text>
                        <View style={styles.playerMeta}>
                            <Text style={styles.playerPos}>⚽ {player.position}</Text>
                            <Text style={styles.playerLoc}>📍 {player.location}</Text>
                        </View>
                    </View>
                    <View style={[styles.onlineDot, { backgroundColor: player.isOnline ? theme.colors.online : theme.colors.offline }]} />
                </View>

                <View style={styles.playerStats}>
                    <View style={styles.playerStatItem}>
                        <Text style={styles.playerStatNum}>{player.gamesPlayed}</Text>
                        <Text style={styles.playerStatLabel}>Games</Text>
                    </View>
                    <View style={styles.playerStatItem}>
                        <Text style={styles.playerStatNum}>{player.wins}</Text>
                        <Text style={styles.playerStatLabel}>Wins</Text>
                    </View>
                    <View style={styles.playerStatItem}>
                        <Text style={[styles.playerStatNum, { color: theme.colors.accent }]}>⭐ {player.rating}</Text>
                        <Text style={styles.playerStatLabel}>Rating</Text>
                    </View>
                </View>

                <View style={styles.playerActions}>
                    <TouchableOpacity
                        style={[styles.playerAddBtn, requested && styles.playerAddBtnSent]}
                        onPress={() => { setRequested(true); onAdd(); }}
                        disabled={player.isFriend || requested}
                    >
                        <Text style={[styles.playerAddText, requested && { color: theme.colors.textSecondary }]}>
                            {player.isFriend ? '✅ Friends' : requested ? '✓ Request Sent' : '+ Add Friend'}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.playerViewBtn}
                        onPress={() => router.push(`/player/${player.id}` as any)}
                    >
                        <Text style={styles.playerViewText}>View Profile</Text>
                    </TouchableOpacity>
                </View>
            </LinearGradient>
        </View>
    );
}

export default function FindScreen() {
    const { sendFriendRequest } = useApp();
    const [search, setSearch] = useState('');
    const [posFilter, setPosFilter] = useState<string | null>(null);

    const filtered = mockPlayers.filter(p => {
        const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()) || p.position.toLowerCase().includes(search.toLowerCase());
        const matchesPos = !posFilter || p.position === posFilter;
        return matchesSearch && matchesPos;
    });

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>🔍 Find Players</Text>
                <Text style={styles.headerSub}>{filtered.length} players found</Text>
            </View>

            <View style={styles.searchBar}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search by name, position, location..."
                    placeholderTextColor={theme.colors.textMuted}
                    value={search}
                    onChangeText={setSearch}
                />
                {search.length > 0 && (
                    <TouchableOpacity onPress={() => setSearch('')}>
                        <Text style={styles.searchClear}>✕</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Position filters */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
                <TouchableOpacity
                    style={[styles.filterChip, !posFilter && styles.filterChipActive]}
                    onPress={() => setPosFilter(null)}
                >
                    <Text style={[styles.filterChipText, !posFilter && styles.filterChipTextActive]}>All</Text>
                </TouchableOpacity>
                {POSITIONS.map(pos => (
                    <TouchableOpacity
                        key={pos}
                        style={[styles.filterChip, posFilter === pos && styles.filterChipActive]}
                        onPress={() => setPosFilter(posFilter === pos ? null : pos)}
                    >
                        <Text style={[styles.filterChipText, posFilter === pos && styles.filterChipTextActive]}>{pos}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 100 }}>
                {filtered.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>🔍</Text>
                        <Text style={styles.emptyText}>No players found</Text>
                        <Text style={styles.emptySubtext}>Try a different search or filter</Text>
                    </View>
                ) : (
                    filtered.map(p => (
                        <PlayerCard key={p.id} player={p} onAdd={() => sendFriendRequest(p.id)} />
                    ))
                )}
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 26 },
    headerSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 2 },
    searchBar: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 14, backgroundColor: theme.colors.card, borderRadius: theme.radius.full, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1, borderColor: theme.colors.border, gap: 10 },
    searchIcon: { fontSize: 16 },
    searchInput: { flex: 1, color: theme.colors.text, fontFamily: 'Inter_400Regular', fontSize: 14 },
    searchClear: { color: theme.colors.textMuted, fontSize: 16 },
    filterScroll: { marginBottom: 8 },
    filterChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: theme.radius.full, backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border },
    filterChipActive: { backgroundColor: theme.colors.primary + '22', borderColor: theme.colors.primary },
    filterChipText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    filterChipTextActive: { color: theme.colors.primary },
    playerCard: { borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    playerCardInner: { padding: 16 },
    playerTop: { flexDirection: 'row', gap: 14, marginBottom: 14 },
    playerAvatar: { fontSize: 40, width: 52, textAlign: 'center' },
    playerInfo: { flex: 1 },
    playerName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 16 },
    playerUsername: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 1 },
    playerMeta: { flexDirection: 'row', gap: 12, marginTop: 6 },
    playerPos: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    playerLoc: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12 },
    onlineDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
    playerStats: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border, marginBottom: 14 },
    playerStatItem: { alignItems: 'center' },
    playerStatNum: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 16 },
    playerStatLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 2 },
    playerActions: { flexDirection: 'row', gap: 10 },
    playerAddBtn: { flex: 1, backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary, },
    playerAddBtnSent: { borderColor: theme.colors.textMuted, backgroundColor: 'transparent' },
    playerAddText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    playerViewBtn: { flex: 1, backgroundColor: theme.colors.secondary + '22', borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.secondary },
    playerViewText: { color: theme.colors.secondary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    emptyState: { alignItems: 'center', paddingTop: 60 },
    emptyEmoji: { fontSize: 48, marginBottom: 12 },
    emptyText: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 },
    emptySubtext: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 14, marginTop: 6 },
    starRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    starLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12, width: 70 },
    stars: { fontSize: 12 },
});
