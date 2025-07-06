// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import EnfantScreen from './EnfantScreen';
import FicheEnfant from './FicheEnfant';
import UpdateEnfant from './UpdateEnfant';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="EnfantScreen" component={EnfantScreen} options={{ headerShown: false }} />
      <Stack.Screen name="FicheEnfant" component={FicheEnfant} options={{ headerShown: false }} />
      <Stack.Screen name="UpdateEnfant" component={UpdateEnfant} options={{ headerShown: false }} />
     


    </Stack.Navigator>
  );
}
