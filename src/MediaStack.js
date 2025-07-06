import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import MediaScreen from './MediaScreen';
import AddMedia from './AddMedia';
import MediaDetailA from './MediaDetailA';

const Stack = createStackNavigator();

export default function MealStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen name="MediaScreen" component={MediaScreen} options={{ headerShown: false }} />
     <Stack.Screen name="AddMedia" component={AddMedia} options={{ headerShown: false }} />
    <Stack.Screen name="MediaDetailA" component={MediaDetailA} options={{ headerShown: false }} />
      
    </Stack.Navigator>
  );
}