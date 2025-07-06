// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import CommentScreenA from './CommentScreenA';
import CommentResponse from './CommentResponse';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="CommentScreenA" component={CommentScreenA} options={{ headerShown: false }} />
      <Stack.Screen name="CommentResponse" component={CommentResponse} options={{ headerShown: false }} />  



    </Stack.Navigator>
  );
}
