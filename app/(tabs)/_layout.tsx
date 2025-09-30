import React from 'react';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,   // Hides the header
        tabBarStyle: { display: 'none' }, // Hides the tab bar
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Hidden Tabs',
        }}
      />
    </Tabs>
  );
}
