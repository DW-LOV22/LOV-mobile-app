import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet } from 'react-native';

import DailyWordScreen from './src/screens/DailyWordScreen';
import EventsScreen from './src/screens/EventsScreen';
import PrayerWallScreen from './src/screens/PrayerWallScreen';
import AboutScreen from './src/screens/AboutScreen';
import { Colors } from './src/constants/colors';
import { setupNotifications } from './src/utils/notifications';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.white,
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    paddingBottom: 4,
    paddingTop: 8,
  },
});

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const iconMap: { [key: string]: string } = {
            DailyWord: 'book-open-variant',
            Events: 'calendar-check',
            PrayerWall: 'hands-pray',
            About: 'information-outline',
          };
          return <MaterialCommunityIcons name={iconMap[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.violet,
        tabBarInactiveTintColor: '#999',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500', marginBottom: 4 },
        tabBarStyle: styles.tabBar,
        headerShown: false,
      })}
    >
      <Tab.Screen name="DailyWord" component={DailyWordScreen} options={{ title: 'Daily Word' }} />
      <Tab.Screen name="Events" component={EventsScreen} options={{ title: 'Events' }} />
      <Tab.Screen name="PrayerWall" component={PrayerWallScreen} options={{ title: 'Prayer Wall' }} />
      <Tab.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    setupNotifications();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={TabNavigator} />
      </Stack.Navigator>
      <StatusBar barStyle="dark-content" backgroundColor="#F9F4F3" />
    </NavigationContainer>
  );
}