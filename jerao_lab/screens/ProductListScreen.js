import * as React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import products from '../data/products';

export default function ProductListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate('Product', { product: item })}>
            <Text style={styles.itemText}>{item.title}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fbffcc',
    padding: 15,
  },
  item: {
    backgroundColor: '#8a015f',
    padding: 14,
    marginBottom: 10,
    borderRadius: 8,
  },
  itemText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});