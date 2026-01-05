import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/Ionicons';
import BottomTab from './src/navigation/BottomTab';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          
          drawerLabelStyle: { fontSize: 22 },
          drawerItemStyle: { height: 65 },
        }}
      >
        <Drawer.Screen
          name="Home"
          component={BottomTab}
           initialParams={{ screen: 'Home' }}
          options={{
            
            drawerIcon: ({ color, size }) => (
              <Icon name="home-outline" color={color} size={size} />
            ),
          }}
        />
  

        <Drawer.Screen
          name="Profile"
          component={BottomTab}
           initialParams={{ screen: 'Profile' }}
          options={{
            
            drawerIcon: ({ color, size }) => (
              <Icon name="person-outline" color={color} size={size} />
            ),
          }}
        />

        <Drawer.Screen
          name="Notification"
          component={BottomTab}
           initialParams={{ screen: 'Notification' }}
          options={{
            drawerIcon: ({ color, size }) => (
              <Icon name="notifications-outline" color={color} size={size} />
            ),
          }}
        />

        <Drawer.Screen
          name="Setting"
          component={BottomTab}
           initialParams={{ screen: 'Setting' }}
          options={{
            drawerIcon: ({ color, size }) => (
              <Icon name="settings-outline" color={color} size={size} />
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
