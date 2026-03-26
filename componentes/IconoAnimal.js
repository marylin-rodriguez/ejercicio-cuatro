import React from 'react';
import { Text, StyleSheet } from 'react-native';

const IconoAnimal = () => {
  return (
    <Text style={styles.texto}>
      🐶 🐱 🐰 🦁 🐸
    </Text>
  );
};

const styles = StyleSheet.create({
  texto: {
    fontSize: 30,
    textAlign: 'center',
    marginVertical: 10,
  },
});

export default IconoAnimal;