import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from '../lib/supabase';

interface Message { id: string; content: string; sender_id: string; created_at: string; }

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const channel = supabase
      .channel('messages-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        const message = payload.new as Message;
        setMessages((current) => [...current, message]);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function sendMessage() {
    if (!draft.trim()) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      Alert.alert('Not signed in');
      return;
    }

    const { error } = await supabase.from('messages').insert({
      conversation_id: '00000000-0000-0000-0000-000000000000',
      sender_id: user.id,
      content: draft.trim(),
    });

    if (error) {
      Alert.alert('Send failed', error.message);
      return;
    }

    setDraft('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Realtime chat</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bubble}>
            <Text>{item.content}</Text>
          </View>
        )}
        style={styles.list}
      />
      <View style={styles.inputRow}>
        <TextInput
          onChangeText={setDraft}
          placeholder="Say hello"
          style={styles.input}
          value={draft}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.button}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  list: {
    flex: 1,
    marginBottom: 12,
  },
  bubble: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 8,
    padding: 12,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderColor: '#d9e0e8',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
