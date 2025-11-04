import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

// Tüm standart TextInput özelliklerini alabilmek için TextInputProps kullanılır.
// Harici stilleri de almak için `style` prop'unu ekliyoruz.
interface CustomInputProps extends TextInputProps {
  // Buraya sadece CustomInput'a özel, ek props'lar eklenebilir.
}

// React.FC, Function Component anlamına gelir.
const CustomInput: React.FC<CustomInputProps> = (props) => {
  // props içinde gelen tüm özellikleri (placeholder, value, onChangeText, secureTextEntry vb.) TextInput'a iletiyoruz.
  return (
    <TextInput
      style={styles.input}
      {...props} // Tüm gelen props'ları TextInput'a aktarır
    />
  );
};

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15, // Inputlar arasına boşluk
    fontSize: 16,
    // Burada merkezi bir tasarım belirliyoruz.
  },
});

export default CustomInput;