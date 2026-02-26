import React from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { adminStats } from '../../src/data/mockData';

function StatRow({ icon, label, value }: { icon: string; label: string; value: string | number }) {
    return (
        <View style={styles.statRow}>
            <Text style={styles.statIcon}>{icon}</Text>
            <Text style={styles.statLabel}>{label}</Text>
            <Text style={styles.statValue}>{value}</Text>
        </View>
    );
}

export default function AdminScreen() {
    const router = useRouter();

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>⚙️ Admin Panel</Text>
                <View style={styles.superBadge}>
                    <Text style={styles.superBadgeText}>SUPERADMIN</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* KPI Daily Dashboard */}
                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.dashboardCard}>
                    <Text style={styles.dashTitle}>📊 TEAMIFY DAILY DASHBOARD</Text>
                    <View style={styles.dashGrid}>
                        {[
                            { label: 'DAU', value: '2,450', change: '+3.2% ✅' },
                            { label: 'New Signups', value: '142', change: '+8 today' },
                            { label: 'Matches', value: '124', change: '-2 yesterday' },
                            { label: 'Messages', value: '8,450', change: '+12% ✅' },
                            { label: 'Reviews', value: '680', change: '+5%' },
                            { label: 'Crash Rate', value: '0.3%', change: '✅ Target <1%' },
                        ].map(kpi => (
                            <View key={kpi.label} style={styles.kpiCard}>
                                <Text style={styles.kpiValue}>{kpi.value}</Text>
                                <Text style={styles.kpiLabel}>{kpi.label}</Text>
                                <Text style={styles.kpiChange}>{kpi.change}</Text>
                            </View>
                        ))}
                    </View>
                </LinearGradient>

                {/* Community Health */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>═══ COMMUNITY HEALTH ═══</Text>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.card}>
                        <StatRow icon="📊" label="Avg Player Rating" value={`⭐ ${adminStats.avgPlayerRating}`} />
                        <View style={styles.divider} />
                        <StatRow icon="⭐" label="Avg Match Rating" value={`⭐ ${adminStats.avgMatchRating}`} />
                        <View style={styles.divider} />
                        <StatRow icon="📝" label="Total Reviews" value={adminStats.totalReviews.toLocaleString()} />
                    </LinearGradient>
                </View>

                {/* Flagged Users */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>⚠️ FLAGGED USERS</Text>
                    {adminStats.flaggedUsers.map((fu, i) => (
                        <LinearGradient key={i} colors={['#2a1515', '#1a0a0a']} style={[styles.flaggedCard, { borderColor: theme.colors.red + '55' }]}>
                            <View style={styles.flaggedTop}>
                                <Text style={styles.flaggedAvatar}>{fu.player.avatar}</Text>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.flaggedName}>{fu.player.name} {fu.player.surname}</Text>
                                    <Text style={styles.flaggedRating}>⭐ {fu.overallRating} overall rating</Text>
                                    <Text style={styles.flaggedReason}>⚠️ {fu.lowAttitudeReviews} low attitude reviews (last 30 days)</Text>
                                </View>
                            </View>
                            <View style={styles.flaggedActions}>
                                <TouchableOpacity style={styles.flaggedBtn}>
                                    <Text style={styles.flaggedBtnText}>👁️ Details</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.flaggedBtn}>
                                    <Text style={styles.flaggedBtnText}>📧 Contact</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.flaggedBtn, { borderColor: theme.colors.accent }]}>
                                    <Text style={[styles.flaggedBtnText, { color: theme.colors.accent }]}>⚠️ Warn</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={[styles.flaggedBtn, { borderColor: theme.colors.red }]}>
                                    <Text style={[styles.flaggedBtnText, { color: theme.colors.red }]}>🚫 Ban</Text>
                                </TouchableOpacity>
                            </View>
                        </LinearGradient>
                    ))}
                </View>

                {/* Top Rated Players */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🌟 TOP RATED PLAYERS</Text>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.card}>
                        {adminStats.topPlayers.map((tp, i) => (
                            <View key={i} style={[i > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 12, marginTop: 12 }]}>
                                <View style={styles.topPlayerRow}>
                                    <Text style={styles.rankNum}>{i + 1}.</Text>
                                    <Text style={styles.topPlayerAvatar}>{tp.player.avatar}</Text>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.topPlayerName}>{tp.player.name} {tp.player.surname}</Text>
                                        <Text style={styles.topPlayerSub}>{tp.reviews} reviews</Text>
                                    </View>
                                    <Text style={styles.topPlayerRating}>⭐ {tp.rating}</Text>
                                    <TouchableOpacity style={styles.promoteBtn}>
                                        <Text style={styles.promoteBtnText}>🏅 Leader</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        ))}
                    </LinearGradient>
                </View>

                {/* Top Venues */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📍 TOP RATED VENUES</Text>
                    <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.card}>
                        {adminStats.topVenues.map((v, i) => (
                            <View key={i} style={[styles.venueRow, i > 0 && { borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 12, marginTop: 12 }]}>
                                <Text style={styles.venueRank}>{i + 1}.</Text>
                                <Text style={styles.venueName}>{v.name}</Text>
                                <Text style={styles.venueRating}>⭐ {v.rating}</Text>
                            </View>
                        ))}
                    </LinearGradient>
                </View>

                {/* Admin Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🔧 ADMIN ACTIONS</Text>
                    <View style={styles.adminActions}>
                        {[
                            { icon: '👥', label: 'Manage Users', color: theme.colors.primary },
                            { icon: '📊', label: 'Full Analytics', color: theme.colors.secondary },
                            { icon: '🚫', label: 'Banned Users', color: theme.colors.red },
                            { icon: '⚙️', label: 'App Settings', color: theme.colors.accent },
                        ].map((a, i) => (
                            <TouchableOpacity key={i} style={[styles.adminActionBtn, { borderColor: a.color + '55' }]}>
                                <LinearGradient colors={[a.color + '22', a.color + '11']} style={styles.adminActionInner}>
                                    <Text style={styles.adminActionIcon}>{a.icon}</Text>
                                    <Text style={[styles.adminActionLabel, { color: a.color }]}>{a.label}</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    backText: { color: theme.colors.primary, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 },
    superBadge: { backgroundColor: theme.colors.accent + '22', paddingHorizontal: 10, paddingVertical: 5, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.accent },
    superBadgeText: { color: theme.colors.accent, fontFamily: 'Inter_700Bold', fontSize: 9, letterSpacing: 1 },
    scroll: { paddingHorizontal: 20, gap: 4 },
    dashboardCard: { borderRadius: theme.radius.xl, padding: 18, borderWidth: 1, borderColor: theme.colors.primary + '33', marginBottom: 24 },
    dashTitle: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 14, letterSpacing: 1, marginBottom: 16, textAlign: 'center' },
    dashGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    kpiCard: { flex: 1, minWidth: '30%', backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: theme.radius.md, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
    kpiValue: { color: theme.colors.text, fontFamily: 'Inter_900Black', fontSize: 18 },
    kpiLabel: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 2 },
    kpiChange: { color: theme.colors.primary, fontFamily: 'Inter_400Regular', fontSize: 9, marginTop: 2, textAlign: 'center' },
    section: { marginBottom: 24 },
    sectionTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15, letterSpacing: 1, marginBottom: 12 },
    card: { borderRadius: theme.radius.lg, padding: 18, borderWidth: 1, borderColor: theme.colors.border },
    statRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    statIcon: { fontSize: 20, width: 28 },
    statLabel: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13, flex: 1 },
    statValue: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
    divider: { height: 1, backgroundColor: theme.colors.border, marginVertical: 12 },
    flaggedCard: { borderRadius: theme.radius.lg, padding: 16, marginBottom: 10, borderWidth: 1 },
    flaggedTop: { flexDirection: 'row', gap: 14, marginBottom: 14 },
    flaggedAvatar: { fontSize: 38 },
    flaggedName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    flaggedRating: { color: theme.colors.red, fontFamily: 'Inter_600SemiBold', fontSize: 13, marginTop: 3 },
    flaggedReason: { color: theme.colors.accent, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    flaggedActions: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
    flaggedBtn: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border },
    flaggedBtnText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    topPlayerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    rankNum: { color: theme.colors.accent, fontFamily: 'Inter_900Black', fontSize: 18, width: 24 },
    topPlayerAvatar: { fontSize: 28 },
    topPlayerName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
    topPlayerSub: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11, marginTop: 2 },
    topPlayerRating: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 15, marginRight: 8 },
    promoteBtn: { backgroundColor: theme.colors.accent + '22', paddingHorizontal: 10, paddingVertical: 5, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.accent + '44' },
    promoteBtnText: { color: theme.colors.accent, fontFamily: 'Inter_600SemiBold', fontSize: 11 },
    venueRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    venueRank: { color: theme.colors.accent, fontFamily: 'Inter_900Black', fontSize: 18, width: 24 },
    venueName: { color: theme.colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 14, flex: 1 },
    venueRating: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 14 },
    adminActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    adminActionBtn: { flex: 1, minWidth: '45%', borderRadius: theme.radius.lg, overflow: 'hidden', borderWidth: 1 },
    adminActionInner: { padding: 18, alignItems: 'center', gap: 8 },
    adminActionIcon: { fontSize: 28 },
    adminActionLabel: { fontFamily: 'Inter_700Bold', fontSize: 13, textAlign: 'center' },
});
