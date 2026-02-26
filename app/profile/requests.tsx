import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { mockFriendRequests } from '../../src/data/mockData';

export default function FriendRequestsScreen() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
    const [received, setReceived] = useState(mockFriendRequests.received);
    const [sent, setSent] = useState(mockFriendRequests.sent);

    const accept = (playerId: string) => setReceived(prev => prev.filter(r => r.player.id !== playerId));
    const decline = (playerId: string) => setReceived(prev => prev.filter(r => r.player.id !== playerId));
    const cancel = (playerId: string) => setSent(prev => prev.filter(r => r.player.id !== playerId));

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Friend Requests</Text>
                <View style={{ width: 60 }} />
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                {(['received', 'sent'] as const).map(t => (
                    <TouchableOpacity
                        key={t}
                        style={[styles.tab, activeTab === t && styles.tabActive]}
                        onPress={() => setActiveTab(t)}
                    >
                        <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>
                            {t === 'received' ? `RECEIVED (${received.length})` : `SENT (${sent.length})`}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {activeTab === 'received' ? (
                    received.length === 0 ? (
                        <View style={styles.empty}><Text style={styles.emptyText}>No pending requests</Text></View>
                    ) : (
                        received.map(req => (
                            <View key={req.player.id} style={styles.requestCard}>
                                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.requestCardInner}>
                                    <View style={styles.requestTop}>
                                        <Text style={styles.requestAvatar}>{req.player.avatar}</Text>
                                        <View style={styles.requestInfo}>
                                            <Text style={styles.requestName}>{req.player.name} {req.player.surname}</Text>
                                            <Text style={styles.requestPos}>⚽ {req.player.position} · ⭐{req.player.rating}</Text>
                                            <Text style={styles.requestLocation}>📍 {req.player.location}</Text>
                                            <Text style={styles.requestMutual}>👥 {req.mutualFriends} mutual friends</Text>
                                        </View>
                                    </View>
                                    <View style={styles.requestBtns}>
                                        <TouchableOpacity style={styles.acceptBtn} onPress={() => accept(req.player.id)}>
                                            <Text style={styles.acceptBtnText}>✅ Accept</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity style={styles.declineBtn} onPress={() => decline(req.player.id)}>
                                            <Text style={styles.declineBtnText}>❌ Decline</Text>
                                        </TouchableOpacity>
                                    </View>
                                </LinearGradient>
                            </View>
                        ))
                    )
                ) : (
                    sent.length === 0 ? (
                        <View style={styles.empty}><Text style={styles.emptyText}>No sent requests</Text></View>
                    ) : (
                        sent.map(req => (
                            <View key={req.player.id} style={styles.requestCard}>
                                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.requestCardInner}>
                                    <View style={styles.requestTop}>
                                        <Text style={styles.requestAvatar}>{req.player.avatar}</Text>
                                        <View style={styles.requestInfo}>
                                            <Text style={styles.requestName}>{req.player.name} {req.player.surname}</Text>
                                            <Text style={styles.requestPos}>⚽ {req.player.position}</Text>
                                            <Text style={styles.requestMutual}>📅 Sent {req.sentDaysAgo} day{req.sentDaysAgo > 1 ? 's' : ''} ago</Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity style={styles.cancelBtn} onPress={() => cancel(req.player.id)}>
                                        <Text style={styles.cancelBtnText}>Cancel Request</Text>
                                    </TouchableOpacity>
                                </LinearGradient>
                            </View>
                        ))
                    )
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
    tabs: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 16, backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 4, borderWidth: 1, borderColor: theme.colors.border },
    tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: theme.radius.md },
    tabActive: { backgroundColor: theme.colors.primary + '22' },
    tabText: { color: theme.colors.textMuted, fontFamily: 'Inter_700Bold', fontSize: 12, letterSpacing: 1 },
    tabTextActive: { color: theme.colors.primary },
    scroll: { paddingHorizontal: 20, gap: 12 },
    requestCard: { borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.border },
    requestCardInner: { padding: 16 },
    requestTop: { flexDirection: 'row', gap: 14, marginBottom: 14 },
    requestAvatar: { fontSize: 42 },
    requestInfo: { flex: 1 },
    requestName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    requestPos: { color: theme.colors.primary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 3 },
    requestLocation: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    requestMutual: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
    requestBtns: { flexDirection: 'row', gap: 10 },
    acceptBtn: { flex: 1, backgroundColor: theme.colors.primary + '22', borderRadius: theme.radius.md, paddingVertical: 11, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.primary },
    acceptBtnText: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 13 },
    declineBtn: { flex: 1, backgroundColor: theme.colors.red + '22', borderRadius: theme.radius.md, paddingVertical: 11, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.red },
    declineBtnText: { color: theme.colors.red, fontFamily: 'Inter_700Bold', fontSize: 13 },
    cancelBtn: { backgroundColor: theme.colors.textMuted + '33', borderRadius: theme.radius.md, paddingVertical: 10, alignItems: 'center' },
    cancelBtnText: { color: theme.colors.textMuted, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    empty: { paddingTop: 60, alignItems: 'center' },
    emptyText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 16 },
});
