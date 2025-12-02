// app/home/_layout.jsx
import React from 'react';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

export default function HomeLayout() {
  const insets = useSafeAreaInsets();
  const TAB_HEIGHT = 70; // same as tabBarStyle height minus insets

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E5E5',
          borderTopWidth: 1,
          height: TAB_HEIGHT + insets.bottom, // automatically increase if nav bar exists
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 10,
          elevation: 8,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        tabBarActiveTintColor: '#DC2626',
        tabBarInactiveTintColor: '#6B7280',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          fontFamily: 'Poppins_600SemiBold',
          marginTop: 4,
        },
        sceneContainerStyle: {
          paddingBottom: TAB_HEIGHT + insets.bottom, // prevent content from being blocked
        },
      }}
    >
      <Tabs.Screen
        name="rates"
        options={{
          title: 'Rates',
          tabBarIcon: ({ color, size }) => (
            <Icon name="bar-chart-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="calculator"
        options={{
          title: 'Calculator',
          tabBarIcon: ({ color, size }) => (
            <Icon name="calculator-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="company"
        options={{
          title: 'Company',
          tabBarIcon: ({ color, size }) => (
            <Icon name="business-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
