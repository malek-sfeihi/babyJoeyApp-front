import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import PlanningA from './PlanningA';
import ListEnfantPlanning from './ListEnfantPlanning';
import UpdatePlanning from './UpdatePlanning';
import AddPlan from './AddPlan';

const Stack = createStackNavigator();

export default function PlanningStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="PlanningA" component={PlanningA} options={{ headerShown: false }} />
      <Stack.Screen name="ListEnfantPlannig" component={ListEnfantPlanning} options={{ headerShown: false }} />
      <Stack.Screen name="UpdatePlanning" component={UpdatePlanning} options={{ headerShown: false }} />
      <Stack.Screen name="AddPlan" component={AddPlan} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
