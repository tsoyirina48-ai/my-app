import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product }: { product: any }) {
  return (
    <View style={styles.card}>
      <Image source={product.image} style={styles.image} contentFit="cover" />
      <Text style={styles.title} numberOfLines={1}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '45%', // По две карточки в ряд с отступами
    margin: '2.5%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 140,
    borderRadius: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    color: '#333',
  },
  price: {
    fontSize: 13,
    color: '#888',
    marginTop: 4,
    fontWeight: 'bold',
  },
});
