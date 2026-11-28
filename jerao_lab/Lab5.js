import * as React from 'react';
import { Pressable, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();
const AboutStackNav = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const stackOptions = {
  headerStyle: { backgroundColor: '#8a015f' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};


const menuButton = (navigation) => (
  <Pressable onPress={() => navigation.getParent()?.openDrawer()}>
    <Text style={{ color: '#fff', fontSize: 24, marginRight: 15 }}>☰</Text>
  </Pressable>
);

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          headerLeft: () => menuButton(navigation),
        })}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}


function AboutStack() {
  return (
    <AboutStackNav.Navigator screenOptions={stackOptions}>
      <AboutStackNav.Screen
        name="About"
        component={AboutScreen}
        options={({ navigation }) => ({
          headerLeft: () => menuButton(navigation),
        })}
      />
    </AboutStackNav.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: '#8a015f',
          drawerActiveBackgroundColor: '#f3d6e8',
          drawerStyle: { backgroundColor: '#fbffcc' },
        }}>
        <Drawer.Screen
          name="HomeStack"
          component={HomeStack}
          options={{ title: 'Home' }}
        />
        <Drawer.Screen
          name="AboutStack"
          component={AboutStack}
          options={{ title: 'About' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}