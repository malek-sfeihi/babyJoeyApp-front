// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HealthA from './HealthA';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="HealthA" component={HealthA} options={{ headerShown: false }} />

     


    </Stack.Navigator>
  );
}
