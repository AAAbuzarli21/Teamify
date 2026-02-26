import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { mockPlayers, mockFriendRequests } from '../../src/data/mockData';

export default function FriendsScreen() {
    const router = useRouter();
    const friends = mockPlayers.filter(p => p.isFriend);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Friends ({friends.length})</Text>
                <View style={{ width: 60 }} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {friends.map(friend => (
                    <View key={friend.id} style={styles.friendItem}>
                        <View style={styles.friendAvatarWrap}>
                            <Text style={styles.friendAvatar}>{friend.avatar}</Text>
                            <View style={[styles.onlineDot, { backgroundColor: friend.isOnline ? theme.colors.online : theme.colors.offline }]} />
                        </View>
                        <View style={styles.friendInfo}>
                            <Text style={styles.friendName}>{friend.name} {friend.surname}</Text>
                            <Text style={[styles.friendStatus, { color: friend.isOnline ? theme.colors.online : theme.colors.textMuted }]}>
                                {friend.isOnline ? '🟢 Online now' : '⚪ Offline'}
                            </Text>
                            <Text style={styles.friendLastPlayed}>⚽ {friend.position} · ⭐ {friend.rating}</Text>
                        </View>
                        <View style={styles.friendActions}>
                            <TouchableOpacity style={styles.msgBtn} onPress={() => router.push('/chat/c1' as any)}>
                                <Text style={styles.msgBtnText}>💬</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.viewBtn} onPress={() => router.push(`/player/${friend.id}` as any)}>
                                <Text style={styles.viewBtnText}>View</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}

                {friends.length === 0 && (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyEmoji}>👥</Text>
                        <Text style={styles.emptyText}>No friends yet</Text>
                        <TouchableOpacity style={styles.findBtn} onPress={() => router.push('/(tabs)/find' as any)}>
                            <Text style={styles.findBtnText}>Find Players →</Text>
                        </TouchableOpacity>
                    </View>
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
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 },
    scroll: { paddingHorizontal: 20 },
    friendItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: theme.colors.border, gap: 14 },
    friendAvatarWrap: { position: 'relative' },
    friendAvatar: { fontSize: 38 },
    onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: theme.colors.background },
    friendInfo: { flex: 1 },
    friendName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    friendStatus: { fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    friendLastPlayed: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    friendActions: { flexDirection: 'row', gap: 8 },
    msgBtn: { backgroundColor: theme.colors.secondary + '22', width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.colors.secondary },
    msgBtnText: { fontSize: 16 },
    viewBtn: { backgroundColor: theme.colors.primary + '22', paddingHorizontal: 12, paddingVertical: 8, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.primary + '44' },
    viewBtnText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    emptyState: { alignItems: 'center', paddingTop: 80, gap: 16 },
    emptyEmoji: { fontSize: 64 },
    emptyText: { color: theme.colors.textSecondary, fontFamily: 'Inter_700Bold', fontSize: 18 },
    findBtn: { backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.full, paddingHorizontal: 24, paddingVertical: 12, borderWidth: 1, borderColor: theme.colors.primary },
    findBtnText: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 14 },
});
