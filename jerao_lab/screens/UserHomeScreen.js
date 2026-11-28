import * as React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

export default function UserHomeScreen({ navigation }) {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  const fetchUser = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://randomuser.me/api');
      const json = await response.json();
      setUser(json.results[0]);
    } catch (e) {
      setError('Could not load user. Please try again.');
    }
    setLoading(false);
  };

  // fetch a user when the screen first opens
  React.useEffect(() => {
    fetchUser();
  }, []);

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color="#8a015f" />}

      {!loading && error !== '' && <Text style={styles.error}>{error}</Text>}

      {!loading && user && (
        <>
          <Pressable
            onPress={() => navigation.navigate('Profile', { user: user })}>
            <Image
              style={styles.picture}
              source={{ uri: user.picture.large }}
            />
          </Pressable>
          <Text style={styles.name}>
            {user.name.first} {user.name.last}
          </Text>
        </>
      )}

      <Pressable style={styles.button} onPress={fetchUser}>
        <Text style={styles.buttonText}>RANDOM USER</Text>
      </Pressable>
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
  picture: {
    width: 150,
    height: 150,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: '#8a015f',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8a015f',
    marginTop: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#8a015f',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 6,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});