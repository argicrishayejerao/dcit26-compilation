import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProductScreen({ route }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title:</Text>
      <Text style={styles.value}>{product.title}</Text>

      <Text style={styles.label}>Description:</Text>
      <Text style={styles.value}>{product.description}</Text>

      <Text style={styles.label}>Rating:</Text>
      <Text style={styles.value}>{product.rating}</Text>

      <Text style={styles.label}>Key:</Text>
      <Text style={styles.value}>{product.key}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fbffcc',
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8a015f',
    marginTop: 14,
  },
  value: {
    fontSize: 15,
    color: '#333',
  },
});