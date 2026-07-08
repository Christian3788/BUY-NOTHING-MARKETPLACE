import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { createListing } from '../lib/listings';

export default function CreateListingScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'gift' | 'wish'>('gift');
  const [imageUrl, setImageUrl] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  async function handleCreate() {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Please fill in both fields');
      return;
    }

    const parsedLatitude = latitude.trim() ? Number(latitude) : undefined;
    const parsedLongitude = longitude.trim() ? Number(longitude) : undefined;

    if ((latitude.trim() && Number.isNaN(parsedLatitude)) || (longitude.trim() && Number.isNaN(parsedLongitude))) {
      Alert.alert('Please use numeric coordinates');
      return;
    }

    try {
      await createListing({
        title: title.trim(),
        description: description.trim(),
        type,
        imageUrl: imageUrl.trim(),
        latitude: parsedLatitude,
        longitude: parsedLongitude,
      });
      Alert.alert('Listing ready', `Created ${title}`);
      setTitle('');
      setDescription('');
      setImageUrl('');
      setLatitude('');
      setLongitude('');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to create listing';
      Alert.alert('Create failed', message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create listing</Text>
      <TextInput onChangeText={setTitle} placeholder="Title" style={styles.input} value={title} />
      <TextInput
        multiline
        onChangeText={setDescription}
        placeholder="Describe what you have or need"
        style={[styles.input, styles.textArea]}
        value={description}
      />
      <TextInput onChangeText={setImageUrl} placeholder="Image URL (optional)" style={styles.input} value={imageUrl} />
      <View style={styles.coordinateRow}>
        <TextInput
          keyboardType="numeric"
          onChangeText={setLatitude}
          placeholder="Latitude"
          style={[styles.input, styles.coordinateInput]}
          value={latitude}
        />
        <TextInput
          keyboardType="numeric"
          onChangeText={setLongitude}
          placeholder="Longitude"
          style={[styles.input, styles.coordinateInput]}
          value={longitude}
        />
      </View>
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
  coordinateRow: {
    flexDirection: 'row',
    gap: 8,
  },
  coordinateInput: {
    flex: 1,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    marginTop: 4,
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
