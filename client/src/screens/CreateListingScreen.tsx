import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createListing } from '../lib/listings';

export default function CreateListingScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'gift' | 'wish'>('gift');

  async function handleCreate() {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Please fill in both fields');
      return;
    }

    try {
      await createListing({ title: title.trim(), description: description.trim(), type });
      Alert.alert('Listing ready', `Created ${title}`);
      setTitle('');
      setDescription('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to create listing';
      Alert.alert('Create failed', message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create listing</Text>
      <TextInput
        onChangeText={setTitle}
        placeholder="Title"
        style={styles.input}
        value={title}
      />
      <TextInput
        multiline
        onChangeText={setDescription}
        placeholder="Describe what you have or need"
        style={[styles.input, styles.textArea]}
        value={description}
      />
      <View style={styles.typeRow}>
        {(['gift', 'wish'] as const).map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => setType(option)}
            style={[styles.typeChip, type === option && styles.typeChipActive]}
          >
            <Text style={type === option ? styles.typeTextActive : styles.typeText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity onPress={handleCreate} style={styles.button}>
        <Text style={styles.buttonText}>Publish</Text>
      </TouchableOpacity>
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
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#d9e0e8',
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  typeChip: {
    backgroundColor: '#e5ebf5',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  typeChipActive: {
    backgroundColor: '#2563eb',
  },
  typeText: {
    color: '#334155',
    textTransform: 'capitalize',
  },
  typeTextActive: {
    color: '#fff',
    textTransform: 'capitalize',
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
