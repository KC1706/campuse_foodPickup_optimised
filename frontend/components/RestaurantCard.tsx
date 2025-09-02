import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function RestaurantCard({ restaurant }: { restaurant: any }) {
  return (
    <View style={styles.card}>
      {restaurant.imageUrl ? (
        <Image source={{ uri: restaurant.imageUrl }} style={styles.image} />
      ) : null}
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{restaurant.name}</Text>
        <Text style={styles.desc}>{restaurant.description}</Text>
        <Text style={styles.queue}>Queue: {restaurant.queueStatus} • ~{restaurant.estimatedWaitTime} min</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 12, padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 12 },
  image: { width: 72, height: 72, borderRadius: 8 },
  name: { fontSize: 18, fontWeight: '600' },
  desc: { color: '#666', marginTop: 4 },
  queue: { marginTop: 8, fontWeight: '500' },
});
