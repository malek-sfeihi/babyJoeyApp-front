import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import ListeEnfantsParent from './ListeEnfantsParent';
import PlanningEnfantParent from './PlanningEnfantParent';

const Stack = createStackNavigator();

export default function PlanningStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="ListEnfantParent" component={ListeEnfantsParent} options={{ headerShown: false }} />
      <Stack.Screen name="PlanningEnfantParent" component={PlanningEnfantParent} options={{ headerShown: false }} />
     
    </Stack.Navigator>
  );
}
