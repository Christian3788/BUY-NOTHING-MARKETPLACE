import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fetchListings, ListingRecord } from '../lib/listings';

export default function ListingsScreen() {
  const [selectedType, setSelectedType] = useState<'all' | 'gift' | 'wish'>('all');
  const [items, setItems] = useState<ListingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItems() {
      try {
        setItems(await fetchListings());
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedType === 'all') return items;
    return items.filter((item) => item.type === selectedType);
  }, [items, selectedType]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Local listings</Text>
      <View style={styles.filterRow}>
        {(['all', 'gift', 'wish'] as const).map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => setSelectedType(option)}
            style={[styles.filterChip, selectedType === option && styles.filterChipActive]}
          >
            <Text style={selectedType === option ? styles.filterTextActive : styles.filterText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
              <Text style={styles.cardMeta}>{item.type.toUpperCase()} • {item.status}</Text>
              {item.image_url ? <Text style={styles.cardMeta}>Image: {item.image_url}</Text> : null}
              {item.latitude != null && item.longitude != null ? (
                <Text style={styles.cardMeta}>{item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}</Text>
              ) : null}
            </View>
          )}
        />
      )}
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
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    backgroundColor: '#e5ebf5',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterChipActive: {
    backgroundColor: '#2563eb',
  },
  filterText: {
    color: '#334155',
    textTransform: 'capitalize',
  },
  filterTextActive: {
    color: '#fff',
    textTransform: 'capitalize',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  cardDescription: {
    color: '#475569',
    marginBottom: 6,
  },
  cardMeta: {
    color: '#64748b',
    fontSize: 12,
    textTransform: 'uppercase',
  },
});
