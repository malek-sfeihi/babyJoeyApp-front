import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import MessagingScreen from './MessagingScreen';
import ChatConversation from './ChatConversation';
import SelectStaff from './SelectStaff';

const Stack = createStackNavigator();

export default function MessagingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="MessagingScreen" component={MessagingScreen} options={{ headerShown: false }} />
      <Stack.Screen name="ChatConversation" component={ChatConversation} options={{ headerShown: false }} />
      <Stack.Screen name="SelectStaff" component={SelectStaff} options={{ headerShown: false }} />

    </Stack.Navigator>
  );
}
