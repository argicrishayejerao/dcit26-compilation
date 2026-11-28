import * as React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

export default function UserProfileScreen({ route }) {
  const { user } = route.params;
  const loc = user.location;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image style={styles.picture} source={{ uri: user.picture.large }} />
      <Text style={styles.name}>
        {user.name.title} {user.name.first} {user.name.last}
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>About</Text>
        <Text style={styles.info}>Age: {user.dob.age}</Text>
        <Text style={styles.info}>Birthday: {user.dob.date.slice(0, 10)}</Text>
        <Text style={styles.info}>Gender: {user.gender}</Text>
        <Text style={styles.info}>
          Address: {loc.street.number} {loc.street.name}, {loc.city},{' '}
          {loc.state}, {loc.country} {loc.postcode}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Contact</Text>
        <Text style={styles.info}>Email: {user.email}</Text>
        <Text style={styles.info}>Phone: {user.phone}</Text>
        <Text style={styles.info}>Cell: {user.cell}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Other</Text>
        <Text style={styles.info}>
          Date registered: {user.registered.date.slice(0, 10)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fbffcc',
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  picture: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#8a015f',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8a015f',
    marginVertical: 12,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#8a015f',
  },
  heading: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8a015f',
    marginBottom: 6,
  },
  info: {
    fontSize: 14,
    color: '#333',
    marginBottom: 3,
  },
});