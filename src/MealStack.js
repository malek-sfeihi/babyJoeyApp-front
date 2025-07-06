import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AddMealsA from "./AddMealsA";
import UpdateMeals from "./UpdateMeals";
import MealsScreen from './MealScreen';

const Stack = createStackNavigator();

export default function MealStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
    <Stack.Screen name="MealScreen" component={MealsScreen} options={{ headerShown: false }} />
     <Stack.Screen name="AddMealsA" component={AddMealsA} options={{ headerShown: false }} />
    <Stack.Screen name="UpdateMeals" component={UpdateMeals} options={{ headerShown: false }} />
      
    </Stack.Navigator>
  );
}