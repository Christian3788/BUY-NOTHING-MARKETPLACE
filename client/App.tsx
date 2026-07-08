import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import AuthScreen from './src/screens/AuthScreen';
import ChatScreen from './src/screens/ChatScreen';
import CreateListingScreen from './src/screens/CreateListingScreen';
import HomeScreen from './src/screens/HomeScreen';
import ListingsScreen from './src/screens/ListingsScreen';
import MapScreen from './src/screens/MapScreen';
import { supabase } from './src/lib/supabase';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(Boolean(data.session));
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session));
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <>
      {isAuthenticated ? <><HomeScreen /><MapScreen /><ListingsScreen /><CreateListingScreen /><ChatScreen /></> : <AuthScreen />}
      <StatusBar style="auto" />
    </>
  );
}
