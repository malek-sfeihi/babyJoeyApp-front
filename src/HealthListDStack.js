// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import UpdateHealth from './UpdateHealth';
import HealthList from './HealthList';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="HealthList" component={HealthList} options={{ headerShown: false }} />
      <Stack.Screen name="UpdateHealth" component={UpdateHealth} options={{ headerShown: false }} />
     


    </Stack.Navigator>
  );
}
