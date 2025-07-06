import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';


import ActivityA from './ActivityA';
import AddActA from './AddActA';
import UpdateActivityA from './UpdateActivityA';
import ActivityE from './ActivityE'; 
const Stack = createStackNavigator();

export default function MealStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen name="ActivityA" component={ActivityA} options={{ headerShown: false }} />
     <Stack.Screen name="AddActA" component={AddActA} options={{ headerShown: false }} />
    <Stack.Screen name="UpdateActivityA" component={UpdateActivityA} options={{ headerShown: false }} />
    <Stack.Screen name="ActivityE" component={ActivityE} options={{ headerShown: false }} />

    </Stack.Navigator>
  );
}