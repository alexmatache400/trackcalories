import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import THEME from '../theme/theme';
import LoginScreen from '../src/screens/login/LoginScreen';
import CreateAccountScreen from '../src/screens/login/CreateAccountScreen';
import HomeScreen from '../src/screens/home/HomeScreen';
import DailyFoodDiaryScreen from '../src/screens/home/DailyFoodDiaryScreen';
import ProfileScreen from '../src/screens/profile/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Home Stack - contains home screen and diary screen
const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen 
        name="DailyFoodDiaryScreen" 
        component={DailyFoodDiaryScreen}
        options={{
          headerShown: true,
          title: "Genereaza mese",
          headerStyle: {
            backgroundColor: THEME.primary,
          },
          headerTintColor: THEME.text,
        }}
      />
    </Stack.Navigator>
  );
};

// Profile Stack - contains profile screen
const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
    </Stack.Navigator>
  );
};

// Main Tab Navigator - bottom tabs
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          }

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: THEME.third,
        tabBarInactiveTintColor: THEME.grey,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: THEME.primary,
          borderTopWidth: 0,
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{ title: 'Acasă' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileStack}
        options={{ title: 'Profil' }}
      />
    </Tab.Navigator>
  );
};

// Auth Stack - login and create account
const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen 
        name="CreateAccountScreen" 
        component={CreateAccountScreen}
        options={{
          headerShown: true,
          title: "Înregistrare",
          headerStyle: {
            backgroundColor: THEME.primary,
          },
          headerTintColor: THEME.text,
        }}
      />
    </Stack.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Auth" component={AuthStack} />
      <Stack.Screen name="Main" component={MainTabs} />
    </Stack.Navigator>
  );
};

// Root Navigation Container
export default function Navigation() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}