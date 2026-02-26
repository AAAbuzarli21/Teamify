import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { theme } from '../../src/theme';

function ConvItem({ conv }: { conv: any }) {
    const router = useRouter();
    return (
        <TouchableOpacity style={styles.convItem} onPress={() => router.push(`/chat/${conv.id}` as any)} activeOpacity={0.8}>
            <View style={styles.convAvatarWrap}>
                <Text style={styles.convAvatar}>{conv.avatar}</Text>
                {conv.type === 'dm' && (
                    <View style={[styles.convOnlineDot, { backgroundColor: conv.isOnline ? theme.colors.online : theme.colors.offline }]} />
                )}
            </View>
            <View style={styles.convBody}>
                <View style={styles.convTopRow}>
                    <Text style={styles.convName}>{conv.name}</Text>
                    <Text style={styles.convTime}>{conv.lastTime}</Text>
                </View>
                <View style={styles.convBottomRow}>
                    <Text style={styles.convLast} numberOfLines={1}>{conv.lastMessage}</Text>
                    {conv.unread > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{conv.unread}</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.convType}>{conv.type === 'dm' ? '💬 Direct' : conv.type === 'team' ? '👥 Team Chat' : '⚽ Match Chat'}</Text>
            </View>
        </TouchableOpacity>
    );
}

export default function ChatScreen() {
    const { conversations } = useApp();
    const [activeTab, setActiveTab] = useState<'all' | 'dm' | 'team' | 'match'>('all');

    const filtered = activeTab === 'all' ? conversations : conversations.filter(c => c.type === activeTab);
    const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>💬 Messages</Text>
                    <Text style={styles.headerSub}>{totalUnread > 0 ? `${totalUnread} unread` : 'All caught up!'}</Text>
                </View>
            </View>

            {/* Subtabs */}
            <View style={styles.subtabs}>
                {(['all', 'dm', 'team', 'match'] as const).map(t => (
                    <TouchableOpacity
                        key={t}
                        style={[styles.subtab, activeTab === t && styles.subtabActive]}
                        onPress={() => setActiveTab(t)}
                    >
                        <Text style={[styles.subtabText, activeTab === t && styles.subtabTextActive]}>
                            {t === 'all' ? 'All' : t === 'dm' ? '💬 DMs' : t === 'team' ? '👥 Team' : '⚽ Match'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={filtered}
                keyExtractor={i => i.id}
                renderItem={({ item }) => <ConvItem conv={item} />}
                contentContainerStyle={styles.list}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                showsVerticalScrollIndicator={false}
            />
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 26 },
    headerSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, marginTop: 2 },
    subtabs: { flexDirection: 'row', marginHorizontal: 20, marginBottom: 12, backgroundColor: theme.colors.card, borderRadius: theme.radius.lg, padding: 4, borderWidth: 1, borderColor: theme.colors.border },
    subtab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: theme.radius.md },
    subtabActive: { backgroundColor: theme.colors.primary + '22' },
    subtabText: { color: theme.colors.textMuted, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
    subtabTextActive: { color: theme.colors.primary },
    list: { paddingHorizontal: 20, paddingBottom: 100 },
    separator: { height: 1, backgroundColor: theme.colors.border },
    convItem: { flexDirection: 'row', paddingVertical: 14, gap: 14, alignItems: 'center' },
    convAvatarWrap: { position: 'relative' },
    convAvatar: { fontSize: 36, width: 50, textAlign: 'center' },
    convOnlineDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: theme.colors.background },
    convBody: { flex: 1 },
    convTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    convName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    convTime: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12 },
    convBottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 3 },
    convLast: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, flex: 1, marginRight: 8 },
    unreadBadge: { backgroundColor: theme.colors.primary, borderRadius: 10, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
    unreadText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 11 },
    convType: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 3 },
});
