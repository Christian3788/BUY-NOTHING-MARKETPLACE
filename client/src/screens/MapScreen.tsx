import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { fuzzLocationForPublicMap } from '../lib/location';

export default function MapScreen() {
  const publicMarker = useMemo(() => fuzzLocationForPublicMap(40.7128, -74.006), []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby listings</Text>
      <Text style={styles.subtitle}>Public map pins are fuzzed within a 500m radius.</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Public pin</Text>
        <Text>{`lat: ${publicMarker.latitude.toFixed(4)}`}</Text>
        <Text>{`lng: ${publicMarker.longitude.toFixed(4)}`}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#5b6472',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  label: {
    fontWeight: '700',
    marginBottom: 6,
  },
});
