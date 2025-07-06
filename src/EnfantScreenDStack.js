// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import EnfantScreen from './EnfantScreen';
import FicheEnfant from './FicheEnfant';
import UpdateEnfant from './UpdateEnfant';
import EnfantScreenD from './EnfantScreenD';
import FicheEnfantD from './FicheEnfantD';
import UpdateHealth from './UpdateHealth';
import HealthD from './HealthD';
import Health from './Health';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="EnfantScreenD" component={EnfantScreenD} options={{ headerShown: false }} />
      <Stack.Screen name="FicheEnfantD" component={FicheEnfantD} options={{ headerShown: false }} />
       <Stack.Screen name="UpdateHealth" component={UpdateHealth} options={{ headerShown: false }} />
      <Stack.Screen name="Health" component={Health} options={{ headerShown: false }} />

     


    </Stack.Navigator>
  );
}
