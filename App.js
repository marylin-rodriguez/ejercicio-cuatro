import React from 'react';
import { View, StyleSheet } from 'react-native';

import IconoAnimal from './componentes/IconoAnimal'; 

export default function App() {
  return (
    <View style={styles.container}>
      <IconoAnimal />
      <IconoAnimal />
      <IconoAnimal />
      <IconoAnimal />
      <IconoAnimal />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});