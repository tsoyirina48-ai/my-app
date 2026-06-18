import React from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function DetailsScreen() {
  // Этот хук получает данные, которые мы передадим с главной страницы
  const { name, price, image } = useLocalSearchParams();

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <ScrollView style={styles.container}>
      <Image source={image} style={styles.mainImage} contentFit="contain" />
      
      <View style={styles.infoSection}>
        <Text style={styles.brand}>ROUNZ</Text>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>

      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.cartButton}>
          <Text style={styles.buttonText}>장바구니</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buttonText}>즉시 구매</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  mainImage: { width: '100%', height: 350 },
  infoSection: { padding: 20 },
  brand: { fontSize: 12, color: '#888' },
  title: { fontSize: 22, fontWeight: 'bold', marginVertical: 10 },
  price: { fontSize: 20, fontWeight: 'bold' },
  actionButtons: { flexDirection: 'row', padding: 20 },
  cartButton: { flex: 1, backgroundColor: '#eee', padding: 15, marginRight: 10, alignItems: 'center' },
  buyButton: { flex: 1, backgroundColor: '#000', padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});
