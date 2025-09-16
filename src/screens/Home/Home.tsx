import React from "react";
import {Text, View} from 'react-native'
import { StatusBar } from "expo-status-bar";
import styles from '../Home/Style';
import {Logo} from '../../components/Logo/Logo'
import { BatButton } from "../../components/BatButton/BatButton";


export default function Home(){
    return(
    <View style={styles.appContainer}>
      <View style={styles.logoContainer}>
        <Logo></Logo>
      </View>
      <View style={styles.inputContainer}>
        <BatButton/>
      </View>
      <StatusBar style="light" />
    </View>
    );
    
  
};
