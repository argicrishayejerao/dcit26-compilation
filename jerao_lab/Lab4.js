import * as React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import SampleModal from './components/SampleModal';

export default function App() {
  const [showModal, setShowModal] = React.useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.buttonWrapper}>
        <Button
          title="CLICK ME!"
          color="#8a015f"
          onPress={() => setShowModal(true)}
        />
      </View>

      <SampleModal
        visible={showModal}
        onClose={() => setShowModal(false)}
      />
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
  buttonWrapper: {
    width: 150,
  },
});