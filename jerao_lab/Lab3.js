import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Button,
  FlatList,
} from 'react-native';

export default function App() {
  const [text, setText] = React.useState('');
  const [items, setItems] = React.useState([]);

  const addItem = () => {
    if (text.trim() === '') return; 
    setItems([...items, text.trim()]); 
    setText(''); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Item List</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          value={text}
          onChangeText={setText}
        />
        <View style={styles.buttonWrapper}>
          <Button title="ADD" onPress={addItem} color="#1e88e5" />
        </View>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.listText}>{item}</Text>
          </View>
        )}
      />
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#999',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    marginRight: 10,
    borderRadius: 5,
  },
  buttonWrapper: {
    width: 70,
  },
  listItem: {
    backgroundColor: '#8a015f',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 6,
    borderLeftColor: '#ffb703',
  },
  listText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});