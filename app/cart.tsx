import React from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState }from 'react';
import  { SafeAreaView } from 'react-native-safe-area-context';



export default function CartScreen() {
  return (
     <SafeAreaView style={{ flex: 1 }}>

    <ScrollView style={styles.container}>
      <Text style={styles.headerTitle}>장바구니</Text>
      
      {/* Пример блока товара в корзине */}
      <View style={styles.cartItem}>
        <View style={styles.checkbox} />
        <View style={styles.productInfo}>
          <Text style={styles.productName}>레이벤 선글라스 클럽마스터</Text>
          <Text style={styles.price}>239,000원</Text>
        </View>
      </View>

      <View style={styles.totalSection}>
        <Text style={styles.totalText}>총 결제금액: 239,000원</Text>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.buttonText}>구매 결정</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  cartItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkbox: { width: 20, height: 20, borderWidth: 1, marginRight: 15 },
  productInfo: { flex: 1 },
  productName: { fontSize: 16 },
  price: { fontWeight: 'bold', marginTop: 5 },
  totalSection: { marginTop: 40, borderTopWidth: 1, paddingTop: 20 },
  totalText: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  checkoutButton: { backgroundColor: '#3b5b99', padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});
