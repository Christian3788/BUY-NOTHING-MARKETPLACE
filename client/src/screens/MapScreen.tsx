import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { fetchListings, ListingRecord } from '../lib/listings';

export default function MapScreen() {
  const [markers, setMarkers] = useState<ListingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMarkers() {
      try {
        const items = await fetchListings();
        setMarkers(items.filter((item) => item.latitude != null && item.longitude != null));
      } finally {
        setLoading(false);
      }
    }

    loadMarkers();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby listings</Text>
      <Text style={styles.subtitle}>Map markers now come from published listings with coordinates.</Text>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : markers.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.label}>No mapped listings yet</Text>
          <Text>Create a listing with latitude and longitude to see it here.</Text>
        </View>
      ) : (
        markers.map((marker) => (
          <View key={marker.id} style={styles.card}>
            <Text style={styles.label}>{marker.title}</Text>
            <Text>{`lat: ${marker.latitude?.toFixed(4)}`}</Text>
            <Text>{`lng: ${marker.longitude?.toFixed(4)}`}</Text>
            <Text style={styles.meta}>{marker.type.toUpperCase()} • {marker.status}</Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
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
    marginBottom: 12,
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
  meta: {
    color: '#64748b',
    marginTop: 6,
    textTransform: 'uppercase',
  },
});
