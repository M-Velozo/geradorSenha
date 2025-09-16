import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './LogoStyles';
import logo from '../../../assets/logoBatman.png'

export function Logo() {
  return (
    <>
<Text style={styles.title}>
    Bat Pass Generator
</Text>
<Image source={logo}
style={{
    resizeMode: 'contain',
    }} >

</Image>
    </>
  );
}