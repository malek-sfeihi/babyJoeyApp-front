// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import PaymentA from './PaymentA';
import UpdateFacture from './UpdateFacture';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="PaymentA" component={PaymentA} options={{ headerShown: false }} />
      <Stack.Screen name="UpdateFacture" component={UpdateFacture} options={{ headerShown: false }} />  



    </Stack.Navigator>
  );
}
