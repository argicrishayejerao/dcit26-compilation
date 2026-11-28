import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import Button from '../components/Button';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Button title="GO BACK HOME" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fbffcc',
  },
});