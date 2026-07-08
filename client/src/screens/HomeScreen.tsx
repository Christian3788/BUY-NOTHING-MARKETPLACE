import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { supabase } from '../lib/supabase';
import { Profile } from '../types';

export default function HomeScreen() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      setProfile(data as Profile | null);
    }

    loadProfile();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby items</Text>
      <Text style={styles.subtitle}>{profile?.username ?? 'Welcome back'}</Text>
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
    fontSize: 16,
  },
});
