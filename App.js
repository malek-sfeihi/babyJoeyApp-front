import React, { useContext, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider, AuthContext } from './src/AuthContext';
import AuthScreen from './src/AuthScreen'
import AdminDrawer from './src/AdminDrawer';
import ParentDrawer from './src/ParentDrawer';
import DoctorDrawer from './src/DoctorDrawer';
import TeacherDrawer from './src/TeacherDrawer';
import { ActivityIndicator, View } from 'react-native';
import { navigationRef } from './src/navigationRef';


function AppNavigator() {
  const { userRole, isLoading } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#5678FF" />
      </View>
    );
  }

  if (!userRole) {
    return <AuthScreen />;
  }

  if (userRole === "ROLE_ADMIN") return <AdminDrawer />;
  if (userRole === "ROLE_PARENT") return <ParentDrawer />;
  if (userRole === "ROLE_DOCTEUR") return <DoctorDrawer />;
  if (userRole === "ROLE_ENSEIGNANT") return <TeacherDrawer />;

  return <AuthScreen />; // fallback
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer ref={navigationRef}>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>

    
  );
}
