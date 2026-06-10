import { Image } from 'expo-image';
import { View, Text, Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>☰</Text>
        <Text style={styles.logo}>ROUNZ</Text>
        <Text style={styles.icon}>😘</Text>

      
    </View>

    <Image source={require('../../assets/images/Hero-girl.png')}
    style={styles.hero}
    />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    height: 90,
    paddingTop: 28,
    backgroundColor: '#f7f4ee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  logo: {
    fontSize: 34,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  icon: {
    fontSize: 26,
  },
  hero: {
    width: '100%',
    height: 751,
  },


  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
