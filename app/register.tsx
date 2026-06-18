import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';




export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const handleNaver = () => {
    Linking.openURL('https://nid.naver.com/user2/join/agree');
  };
  const handleKakao = () => {
    Linking.openURL('https://accounts.kakao.com/weblogin/create_account');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <ScrollView style={styles.container}>
      <Text style={styles.title}>회원가입</Text>
      
      <Text style={styles.label}>이름</Text>
      <TextInput 
        style={styles.input} 
        placeholder="이름을 입력해주세요" 
        value={name} 
        onChangeText={setName} 
      />

      <Text style={styles.label}>이메일</Text>
      <TextInput 
        style={styles.input} 
        placeholder="이메일을 입력해주세요" 
        value={email} 
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={styles.label}>비밀번호</Text>
      <TextInput 
        style={styles.input} 
        placeholder="비밀번호를 입력해주세요" 
        value={password} 
        onChangeText={setPassword}
        secureTextEntry 
      />

      <Text style={styles.label}>비밀번호 확인</Text>
      <TextInput 
        style={styles.input} 
        placeholder="비밀번호를 다시 입력해주세요" 
        value={confirmPassword} 
        onChangeText={setConfirmPassword}
        secureTextEntry 
      />

      <TouchableOpacity style={styles.registerButton} onPress={() => console.log('Регистрация:', { name, email })}>
        <Text style={styles.buttonText}>회원가입</Text>
      </TouchableOpacity>
      <Text style={styles.loginLink}>이미 계정이 있으신가요?
        <Text style={{ color: '#3b5b99', textDecorationLine: 'underline' }}
        onPress={() => router.push('/login')} 
        >
          로그인
        </Text>
      </Text>

      <View style={styles.divider} />
      <TouchableOpacity style={styles.naverButton}
      onPress={handleNaver}>
        <View style={styles.buttonContent}>
            <Image source={require('@/assets/logo_naver.png')}
            style={{ width: 30, height: 30, marginRight: 10 }} />
          <Text style={styles.buttonText}>네이버로 회원가입</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.kakaoButton}
      onPress={handleKakao}>
        <View style={styles.buttonContent}>
            <Image source={require('@/assets/logo_kakao.png')}
            style={{ width: 26, height: 24, marginRight: 10 }} />
            <Text style={styles.kakaoButtonText}>카카오로 회원가입</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { marginTop: 15, marginBottom: 5, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8 },
  registerButton: { backgroundColor: '#3b5b99', padding: 15, marginTop: 30, alignItems: 'center', borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 20 },
  buttonContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  naverButton: { backgroundColor: '#03A94D', padding: 15, marginTop: 10, borderRadius: 8 },
  kakaoButton: { backgroundColor: '#FEE500', padding: 15, marginTop: 10, borderRadius: 8 },
  kakaoButtonText: { color: '#000', fontWeight: 'bold' },
  loginLink: { marginTop: 15, textAlign: 'center', color: '#666' 
  }
});
