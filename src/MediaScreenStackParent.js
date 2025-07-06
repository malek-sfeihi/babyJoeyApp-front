// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import MediaScreenParent from './MediaScreenParent';
import MediaDetailA from './MediaDetailA';

const Stack = createStackNavigator();

export default function MediaScreenStackParent() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="MediaScreen" component={MediaScreenParent} options={{ headerShown: false }} />
      <Stack.Screen name="MediaDetailA" component={MediaDetailA} options={{ headerShown: false }} />  

    </Stack.Navigator>
  );
}
