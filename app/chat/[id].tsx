import React, { useState, useRef } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { theme } from '../../src/theme';
import { mockConversations } from '../../src/data/mockData';

const MOCK_MESSAGES = [
    { id: '1', text: 'Hey! Ready for Sunday?', senderId: 'u2', time: '10:32 AM' },
    { id: '2', text: 'Absolutely! What time are you getting there?', senderId: 'u1', time: '10:34 AM' },
    { id: '3', text: 'Around 2:30 to warm up. Should we bring extra balls?', senderId: 'u2', time: '10:35 AM' },
    { id: '4', text: 'Good idea. I\'ll bring 2. See you Sunday! ⚽', senderId: 'u1', time: '10:36 AM' },
    { id: '5', text: 'Perfect! See you Sunday! 🙌', senderId: 'u2', time: '10:37 AM' },
];

export default function ChatDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const conv = mockConversations.find(c => c.id === id) ?? mockConversations[0];
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [input, setInput] = useState('');
    const scrollRef = useRef<ScrollView>(null);

    const sendMessage = () => {
        if (!input.trim()) return;
        setMessages(prev => [...prev, { id: String(Date.now()), text: input, senderId: 'u1', time: 'Now' }]);
        setInput('');
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    };

    return (
        <LinearGradient colors={['#050810', '#0a0e1a', '#0f1929']} style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backText}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerAvatar}>{conv.avatar}</Text>
                    <View>
                        <Text style={styles.headerName}>{conv.name}</Text>
                        {conv.isOnline !== undefined && (
                            <Text style={[styles.headerStatus, { color: conv.isOnline ? theme.colors.online : theme.colors.textMuted }]}>
                                {conv.isOnline ? '🟢 Online' : '⚪ Offline'}
                            </Text>
                        )}
                    </View>
                </View>
                <View style={{ width: 32 }} />
            </View>

            <ScrollView
                ref={scrollRef}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.messagesList}
                onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
            >
                {messages.map(msg => {
                    const isMe = msg.senderId === 'u1';
                    return (
                        <View key={msg.id} style={[styles.messageRow, isMe && styles.messageRowMe]}>
                            {!isMe && <Text style={styles.messageSenderAvatar}>{conv.avatar}</Text>}
                            <View style={[styles.messageBubble, isMe ? styles.messageBubbleMe : styles.messageBubbleThem]}>
                                <Text style={[styles.messageText, isMe && styles.messageTextMe]}>{msg.text}</Text>
                                <Text style={[styles.messageTime, isMe && { color: 'rgba(0,0,0,0.5)' }]}>{msg.time}</Text>
                            </View>
                        </View>
                    );
                })}
                <View style={{ height: 16 }} />
            </ScrollView>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        placeholder="Type a message..."
                        placeholderTextColor={theme.colors.textMuted}
                        value={input}
                        onChangeText={setInput}
                        multiline
                    />
                    <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
                        <LinearGradient colors={[theme.colors.primary, theme.colors.primaryDark]} style={styles.sendBtnInner}>
                            <Text style={styles.sendIcon}>➤</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
    backText: { color: theme.colors.primary, fontFamily: 'Inter_700Bold', fontSize: 24 },
    headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    headerAvatar: { fontSize: 28 },
    headerName: { color: theme.colors.text, fontFamily: 'Inter_700Bold', fontSize: 16 },
    headerStatus: { fontFamily: 'Inter_400Regular', fontSize: 12, marginTop: 2 },
    messagesList: { padding: 16, gap: 10 },
    messageRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
    messageRowMe: { flexDirection: 'row-reverse' },
    messageSenderAvatar: { fontSize: 24 },
    messageBubble: { maxWidth: '75%', borderRadius: 18, padding: 12, paddingHorizontal: 16 },
    messageBubbleMe: { backgroundColor: theme.colors.primary, borderBottomRightRadius: 4 },
    messageBubbleThem: { backgroundColor: theme.colors.card, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: theme.colors.border },
    messageText: { color: theme.colors.text, fontFamily: 'Inter_400Regular', fontSize: 15 },
    messageTextMe: { color: '#000' },
    messageTime: { color: theme.colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10, marginTop: 4, alignSelf: 'flex-end' },
    inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, padding: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: theme.colors.border },
    input: { flex: 1, backgroundColor: theme.colors.card, borderRadius: 22, paddingHorizontal: 18, paddingVertical: 12, color: theme.colors.text, fontFamily: 'Inter_400Regular', fontSize: 15, borderWidth: 1, borderColor: theme.colors.border, maxHeight: 100 },
    sendBtn: { borderRadius: 22, overflow: 'hidden' },
    sendBtnInner: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    sendIcon: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 16 },
});
