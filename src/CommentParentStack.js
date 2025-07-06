// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import CommentResponse from './CommentResponse';
import CommentScreen from './CommentScreen';

const Stack = createStackNavigator();

export default function CommentParentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="CommentScreen" component={CommentScreen} options={{ headerShown: false }} />
      <Stack.Screen name="CommentResponse" component={CommentResponse} options={{ headerShown: false }} />  



    </Stack.Navigator>
  );
}
