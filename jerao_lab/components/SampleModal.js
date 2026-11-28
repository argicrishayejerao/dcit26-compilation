import * as React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  ScrollView,
  Button,
  StyleSheet,
} from 'react-native';

const longText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Semper eget duis at tellus at urna condimentum mattis pellentesque. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\n\n' +
  'Pellentesque elit eget gravida cum sociis natoque penatibus. Tincidunt lobortis feugiat vivamus at augue eget arcu dictum. Quis varius quam quisque id diam vel quam elementum pulvinar. Eros donec ac odio tempor orci dapibus ultrices in iaculis. Fermentum et sollicitudin ac orci phasellus egestas tellus rutrum. Vitae turpis massa sed elementum tempus egestas sed sed risus. Mauris nunc congue nisi vitae suscipit tellus mauris a diam. Id donec ultrices tincidunt arcu non sodales neque sodales ut.\n\n';

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}>
      <View style={styles.container}>
        <Image
          style={styles.image}
          source={require('../assets/smiski.jpg')}
        />

        <ScrollView style={styles.scroll}>
          <Text style={styles.text}>{longText}</Text>
        </ScrollView>

        <View style={styles.buttonWrapper}>
          <Button title="CLOSE" color="#8a015f" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fbffcc',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 15,
    marginBottom: 20,
  },
  scroll: {
    flex: 1,
    width: '100%',
    marginBottom: 15,
  },
  text: {
    fontSize: 14,
    textAlign: 'justify',
    color: '#333',
  },
  buttonWrapper: {
    width: 120,
  },
});