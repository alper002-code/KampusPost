import React, { useState } from 'react'; 
import { View, Text, StyleSheet, Button, Alert } from 'react-native'; 
import CustomInput from './CustomInput'; 

const LoginScreen = () => {
  // E-posta ve Şifre değerlerini tutmak için state tanımlıyoruz
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // ------------------------------------------------------------------
  // YENİ FONKSİYON: Butona tıklandığında çalışacak işlev
  // ------------------------------------------------------------------
  const handleLogin = () => {
    // Girilen e-posta ve şifreyi konsola yazdırın
    console.log('Kullanıcı Girişi Denemesi:'); 
    console.log('E-posta:', email); 
    console.log('Şifre:', password); 
    
    // Opsiyonel: Konsola yazdırıldığını kullanıcıya bildirmek için bir Alert ekleyebilirsiniz.
    Alert.alert("Giriş Denemesi", "Değerler konsola yazdırıldı!"); 
  };
  // ------------------------------------------------------------------

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>

      {/* E-posta Girişi */}
      <CustomInput
        placeholder="E-posta Adresi"
        keyboardType="email-address"
        value={email} 
        onChangeText={setEmail} 
        autoCapitalize="none"
      />

      {/* Şifre Girişi */}
      <CustomInput
        placeholder="Şifre"
        secureTextEntry={true}
        value={password} 
        onChangeText={setPassword} 
      />

      {/* Giriş Yap Butonu - onPress fonksiyonu güncellendi */}
      <View style={styles.buttonContainer}>
        <Button
          title="Giriş Yap"
          onPress={handleLogin} // handleLogin fonksiyonunu butona bağladık
          color="#1E90FF"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20, 
    justifyContent: 'center', 
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40, 
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 10,
  }
});

export default LoginScreen;