import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import Profile from '../screens/Profile';
import Notification from '../screens/Notification';
import Setting from '../screens/Setting';
import Icon from 'react-native-vector-icons/Ionicons';
const Tab=createBottomTabNavigator();
const BottomTab = () => {
  return (
    <Tab.Navigator 
    initialRouteName='Home'
    screenOptions={{
      tabBarActiveTintColor: 'blue',
      tabBarInactiveTintColor: 'gray',
  //  TEXT SIZE
        tabBarLabelStyle: {
          fontSize: 16,        //  text bada
          fontWeight: '600',
        },
          //  TAB HEIGHT
        tabBarStyle: {
          height: 70,          //  bar height
          paddingBottom: 8,
        },
    }}
    >
      <Tab.Screen name="Home" component={Home} options={{
        headerShown:false,
        tabBarIcon: ({ color, size }) => (
          <Icon name="home-outline" color={color} size={size} />
        ),
      }} />
      <Tab.Screen name="Profile" component={Profile} options={{
         headerShown:false,
        tabBarIcon: ({ color, size }) => (
          <Icon name="person-circle" color={color} size={size} />
        ),
      }} />
      <Tab.Screen name="Notification" component={Notification} options={{
         headerShown:false,
        tabBarIcon: ({ color, size }) => (
          <Icon name="notifications" color={color} size={size} />
        ),
      }} />
      <Tab.Screen name="Setting" component={Setting} options={{
         headerShown:false,
        tabBarIcon: ({ color, size }) => (
          <Icon name="settings" color={color} size={size} />
        ),
      }} />

    </Tab.Navigator>
  )
}

export default BottomTab