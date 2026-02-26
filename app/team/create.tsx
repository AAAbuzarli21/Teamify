import React, { useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { theme } from '../../src/theme';
import { POSITIONS } from '../../src/data/mockData';

export default function CreateTeamScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [isPublic, setIsPublic] = useState(true);
    const [sport, setSport] = useState('Football');
    const [created, setCreated] = useState(false);

    const handleCreate = () => {
        if (!name.trim()) return;
        setCreated(true);
        setTimeout(() => router.back(), 1800);
    };

    if (created) {
        return (
            <LinearGradient colors={['#050810', '#0a0e1a']} style={styles.successContainer}>
                <Text style={styles.successEmoji}>🎉</Text>
                <Text style={styles.successTitle}>Team Created!</Text>
                <Text style={styles.successSub}>Invitations have been sent to your friends.</Text>
            </LinearGradient>
        );
    }

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.cancelText}>← Cancel</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Create Team</Text>
                <TouchableOpacity onPress={handleCreate}>
                    <Text style={[styles.createText, !name.trim() && { opacity: 0.4 }]}>Create</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
                {/* Team Name */}
                <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Team Name *</Text>
                    <TextInput
                        style={styles.fieldInput}
                        placeholder="e.g. Thunder FC"
                        placeholderTextColor={theme.colors.textMuted}
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                {/* Sport */}
                <View style={styles.field}>
                    <Text style={styles.fieldLabel}>Sport</Text>
                    <View style={styles.sportChips}>
                        {['Football', 'Basketball', 'Futsal', 'Beach Soccer'].map(s => (
                            <TouchableOpacity
                                key={s}
                                style={[styles.chip, sport === s && styles.chipActive]}
                                onPress={() => setSport(s)}
                            >
                                <Text style={[styles.chipText, sport === s && styles.chipTextActive]}>{s}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Visibility */}
                <View style={styles.field}>
                    <View style={styles.toggleRow}>
                        <View>
                            <Text style={styles.fieldLabel}>{isPublic ? '🌐 Public Team' : '🔒 Private Team'}</Text>
                            <Text style={styles.fieldHint}>
                                {isPublic ? 'Anyone can request to join' : 'Only captain can invite players'}
                            </Text>
                        </View>
                        <Switch
                            value={isPublic}
                            onValueChange={setIsPublic}
                            trackColor={{ true: theme.colors.primary, false: theme.colors.border }}
                            thumbColor={isPublic ? '#fff' : theme.colors.textMuted}
                        />
                    </View>
                </View>

                {/* Info */}
                <LinearGradient colors={['#1a2235', '#0f1929']} style={styles.infoCard}>
                    <Text style={styles.infoTitle}>ℹ️ How it works</Text>
                    <Text style={styles.infoText}>• You become the Captain by default</Text>
                    <Text style={styles.infoText}>• Invite friends from your friends list</Text>
                    <Text style={styles.infoText}>• Invited players get a push notification</Text>
                    <Text style={styles.infoText}>• They can confirm or reject the invite</Text>
                    <Text style={styles.infoText}>• Captain can promote others to captain</Text>
                </LinearGradient>

                <TouchableOpacity
                    style={[styles.createBtn, !name.trim() && { opacity: 0.5 }]}
                    onPress={handleCreate}
                    disabled={!name.trim()}
                >
                    <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.createBtnInner}>
                        <Text style={styles.createBtnText}>⚽ Create Team</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={{ height: 80 }} />
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
    cancelText: { color: theme.colors.red, fontFamily: 'Inter_600SemiBold', fontSize: 15 },
    headerTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 17 },
    createText: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 15 },
    scroll: { paddingHorizontal: 20, gap: 24, paddingTop: 8 },
    field: { gap: 8 },
    fieldLabel: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15 },
    fieldHint: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 4 },
    fieldInput: { backgroundColor: theme.colors.card, borderRadius: theme.radius.md, paddingHorizontal: 16, paddingVertical: 14, color: theme.colors.text, fontFamily: 'Inter_400Regular', fontSize: 15, borderWidth: 1, borderColor: theme.colors.border },
    sportChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: theme.radius.full, backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border },
    chipActive: { backgroundColor: theme.colors.primary + '22', borderColor: theme.colors.primary },
    chipText: { color: theme.colors.textSecondary, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
    chipTextActive: { color: theme.colors.primary },
    toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.colors.card, borderRadius: theme.radius.md, padding: 16, borderWidth: 1, borderColor: theme.colors.border },
    infoCard: { borderRadius: theme.radius.lg, padding: 18, gap: 8, borderWidth: 1, borderColor: theme.colors.border },
    infoTitle: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 15, marginBottom: 4 },
    infoText: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 13 },
    createBtn: { borderRadius: theme.radius.lg, overflow: 'hidden' },
    createBtnInner: { paddingVertical: 18, alignItems: 'center' },
    createBtnText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 17 },
    successContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
    successEmoji: { fontSize: 72 },
    successTitle: { color: theme.colors.primary, fontFamily: 'Inter_900Black', fontSize: 30 },
    successSub: { color: theme.colors.textSecondary, fontFamily: 'Inter_400Regular', fontSize: 15, textAlign: 'center', paddingHorizontal: 40 },
});
