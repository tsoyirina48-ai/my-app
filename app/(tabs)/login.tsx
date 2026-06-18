import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
<ScrollView style={styles.container}>
      <Text style={styles.title}>로그인</Text>
      <Text style={styles.subtitle}>ROUNZ 계정으로 로그인하세요</Text>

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

      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.buttonText}>로그인</Text>
      </TouchableOpacity>

      <Text style={styles.registerLink}>아직 계정이 없으신가요? 회원가입</Text>

      <TouchableOpacity style={styles.naverButton}>
         <View style={styles.buttonContent}>
            <Image source={require('@/assets/images/logo_naver.png')}
            style={{ width: 20, height: 20, marginRight: 10 }} />
          <Text style={styles.buttonText}>네이버로 로그인</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.kakaoButton}>
        <View style={styles.buttonContent}>
            <Image source={require('@/assets/images/logo_kakao.png')}
            style={{ width: 26, height: 24, marginRight: 10 }} />
          <Text style={[styles.buttonText, { color: '#000' }]}>카카오로 로그인</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
} 

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { marginBottom: 20, color: '#666' },
  label: { marginTop: 15, marginBottom: 5, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8 },
  loginButton: { backgroundColor: '#3b5b99', padding: 15, marginTop: 30, alignItems: 'center', borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  registerLink: { marginTop: 15, textAlign: 'center', color: '#666' },
  buttonContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  naverButton: { backgroundColor: '#03A94D', padding: 15, marginTop: 15, borderRadius: 8 },
  kakaoButton: { backgroundColor: '#FEE500', padding: 15, marginTop: 10, borderRadius: 8 },
});

  
