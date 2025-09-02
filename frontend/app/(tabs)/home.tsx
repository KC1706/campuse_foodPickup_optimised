import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import RestaurantCard from '../../components/RestaurantCard';
import api from '../../services/api';
import { setupSocket, getSocket } from '../../services/socket';

export default function HomeScreen() {
  const [restaurants, setRestaurants] = useState<any[]>([]);

  useEffect(() => {
    setupSocket();
    const socket = getSocket();

    const fetchRestaurants = async () => {
      try {
        const res = await api.get('/restaurants');
        setRestaurants(res.data);
      } catch (e) {
        console.error('Failed to fetch restaurants', e);
      }
    };

    fetchRestaurants();

    socket.on('queueUpdate', (data: any) => {
      setRestaurants(prev => prev.map(r => r.id === data.restaurantId ? { ...r, queueStatus: data.status, estimatedWaitTime: data.waitTime } : r));
    });

    return () => {
      socket.off('queueUpdate');
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Restaurants</Text>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard restaurant={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});
