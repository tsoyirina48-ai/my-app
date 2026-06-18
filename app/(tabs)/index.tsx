import { Image } from 'expo-image';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';




const productImages: { [key: number]: any } = {
  1: require('../../assets/images/1.webp'),
  2: require('../../assets/images/2.webp'),
  3: require('../../assets/images/3.webp'),
  4: require('../../assets/images/4.webp'),
  5: require('../../assets/images/5.webp'),
  6: require('../../assets/images/6.webp'),
  7: require('../../assets/images/7.webp'),
  8: require('../../assets/images/8.webp'),
  9: require('../../assets/images/9.webp'),
  10: require('../../assets/images/10.webp'),
  11: require('../../assets/images/11.webp'),
  12: require('../../assets/images/12.webp'),
  13: require('../../assets/images/13.webp'),
  14: require('../../assets/images/14.webp'),
  15: require('../../assets/images/15.webp'),
  16: require('../../assets/images/16.webp'),
  17: require('../../assets/images/17.webp'),
  18: require('../../assets/images/18.webp'),
  19: require('../../assets/images/19.webp'),
  20: require('../../assets/images/20.webp'),
  21: require('../../assets/images/21.webp'),
  22: require('../../assets/images/22.webp'),
  23: require('../../assets/images/23.webp'),
  24: require('../../assets/images/24.webp'),
  25: require('../../assets/images/25.webp'),
  26: require('../../assets/images/26.webp'),
  27: require('../../assets/images/27.webp'),
  28: require('../../assets/images/28.webp'),
  29: require('../../assets/images/29.webp'),
  30: require('../../assets/images/30.webp'),
  31: require('../../assets/images/31.webp'),
  32: require('../../assets/images/32.webp'),
  33: require('../../assets/images/33.webp'),
  34: require('../../assets/images/34.webp'),
  35: require('../../assets/images/35.webp'),
  36: require('../../assets/images/36.webp'),
  37: require('../../assets/images/37.webp'),
  38: require('../../assets/images/38.webp'),
  39: require('../../assets/images/39.webp'),
  40: require('../../assets/images/40.webp'),
  41: require('../../assets/images/41.webp'),
  42: require('../../assets/images/42.webp'),
  43: require('../../assets/images/43.webp'),
  44: require('../../assets/images/44.webp'),
  45: require('../../assets/images/45.webp'),
  46: require('../../assets/images/46.webp'),
  47: require('../../assets/images/47.webp'),
  48: require('../../assets/images/48.webp'),
  49: require('../../assets/images/49.webp'),
  50: require('../../assets/images/50.webp'),
  51: require('../../assets/images/51.webp'),
  52: require('../../assets/images/52.webp'),
  53: require('../../assets/images/53.webp'),
  54: require('../../assets/images/54.webp'),
  55: require('../../assets/images/55.webp'),
  56: require('../../assets/images/56.webp'),
  57: require('../../assets/images/57.webp'),
}
// Автоматически создаем список из 57 товаров
const products = Array.from({ length: 57 }, (_, i) => {
  const id= i + 1;
  return {
    id: id,
  image: productImages[id],
  name: `안경 ${i + 1}`,
  price: `${id * 100}원`
};
});

export default function MainScreen() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleProfilePress = () => {
    if (isLoggedIn) {
      router.push('/login');
    } else {
      router.push('/register');
    }
  };
  
  return (
    <SafeAreaView style={{ flex: 1}}>
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 1. HEADER */}
      <View style={styles.header}>
      <View style={styles.headerLeft}>
        <TouchableOpacity><Text style={styles.icon}>☰</Text></TouchableOpacity>
        <Text style={styles.logo}>ROUNZ</Text>
       </View>
        <View style={styles.headerRight}>

          <TouchableOpacity style={styles.iconMargin} onPress={() => router.push('/login')}>
            <Text style={styles.icon}>👤</Text></TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/cart')}>
            <Text style={styles.icon}>🛒</Text></TouchableOpacity>
        </View>
      </View>


      {/* 2. HERO BANNER */}
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>ROUNZ - 세상을{'\n'}다르게 보는 방법</Text>
        <TouchableOpacity style={styles.heroButton}>
          <Text style={styles.heroButtonText}>시작하기</Text>
          </TouchableOpacity>
      </View>

      {/*3. NOTICE BLOCK*/}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>안내</Text>
        <View style={styles.noticeBox}>
          <View style={styles.noticeTabs}>
            <Text style={[styles.noticeTab, styles.noticeTabActive]}>공지사항</Text>
            <Text style={styles.noticeTab}>FAQ</Text>
          </View>
          <View  style={styles.noticeContent}>
            <Text style={styles.noticeText}>[공지] 2023 봄/여름 신상품 출시 안내</Text>
            <Text style={styles.noticeDate}>05.28</Text>
          </View>
        </View>
      </View>
           {/* 4. CATEGORIES (Категории) */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>카테고리</Text>
          <View style={styles.categoryRow}>
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}><Text>🕶</Text></View>
              <Text style={styles.categoryText}>선글라스</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}><Text>👓</Text></View>
              <Text style={styles.categoryText}>안경테</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}><Text>🛡</Text></View>
              <Text style={styles.categoryText}>블루라이트</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.categoryItem}>
              <View style={styles.categoryIcon}><Text>💍</Text></View>
              <Text style={styles.categoryText}>액세서리</Text>
            </TouchableOpacity>
          </View>
        </View>

         {/* 5. RECOMMENDED (추천 컬렉션) */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>추천 컬렉션</Text>
            <TouchableOpacity><Text style={styles.moreLink}>더보기 {'>'}</Text></TouchableOpacity>
          </View>
          <View style={styles.grid}>
            {/* Используем ВАШ массив products */}
            {products.map((item) => (
              <View key={item.id} style={styles.gridItem}>
                {/* Вставляем РЕАЛЬНУЮ картинку из вашей базы */}
                <Image 
                  source={item.image} 
                  style={styles.productImagePlaceholder} 
                  contentFit="cover" 
                />
                <Text style={styles.productBrand}>ROUNZ</Text>
                {/* Берем название (안경 1, 안경 2...) из вашего массива */}
                <Text style={styles.productTitle}>{item.name}</Text>
                <Text style={styles.productRating}>★★★★★</Text>
                {/* Берем цену из вашего массива */}
                <Text style={styles.productPrice}>{item.price}</Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  /* HEADER */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logo: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginLeft: 15,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
},
  icon: {
    fontSize: 20,
  },
  iconMargin: {
    marginLeft: 16,
  },
  /* HERO */
  heroSection: {
    backgroundColor: '#e6dfd8',
    padding: 30,
    paddingVertical: 50,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 12,
    color: '#555',
    marginBottom: 20,
  },
  heroButton: {
    backgroundColor: '#3b5b99',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  heroButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  /* COMMON SECTIONS */
  sectionContainer: {
    padding: 20,
    borderBottomWidth: 8,
    borderBottomColor: '#f5f5f5',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  moreLink: {
    fontSize: 12,
    color: '#888',
  },
  /* NOTICE BOX */
  noticeBox: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 16,
  },
  noticeTabs: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  noticeTab: {
    fontSize: 14,
    marginRight: 16,
    color: '#888',
  },
  noticeTabActive: {
    color: '#000',
    fontWeight: 'bold',
  },
  noticeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  noticeText: {
    fontSize: 12,
    color: '#333',
  },
  noticeDate: {
    fontSize: 12,
    color: '#888',
  },
  /* CATEGORIES */
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
  },
  categoryIcon: {
    width: 60,
    height: 60,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
  },
  /* GRID */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },
  gridItem: {
    width: '48%',
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  productImagePlaceholder: {
    width: '100%',
    height: 150,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 8,
  },
  productBrand: {
    fontSize: 10,
    color: '#888',
    marginBottom: 2,
  },
  productTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  productRating: {
    fontSize: 10,
    color: '#555',
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    marginTop: 4,
  }
});



   
  