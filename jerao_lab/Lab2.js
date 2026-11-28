import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>

      <View style={styles.con1}>
        <Text style={styles.t1}>Name:</Text>
        <Text style={styles.t2}>Argi Crishaye A. Jerao</Text>

        <Text style={styles.t1}>Age:</Text>
        <Text style={styles.t2}>21</Text>

        <Text style={styles.t1}>Course/Year/Section:</Text>
        <Text style={styles.t2}>BSCS 3-5</Text>

        <Text style={styles.t1}>About Me:</Text>
        <Text style={styles.t2}>I love dogs.</Text>

        <Text style={styles.t1}>Achievements:</Text>
        <Text style={styles.t2}>- Survive in life</Text>

        <Text style={styles.t1}>Skills:</Text>
        <Text style={styles.t2}>- Java</Text>
        <Text style={styles.t2}>- HTML</Text>
        <Text style={styles.t2}>- Web Development</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fbffcc',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8a015f',
    textAlign: 'center',
    marginBottom: 20,
  },
  con1: {
    alignItems: 'flex-start',
  },
  t1: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  t2: {
    fontSize: 14,
  },
});