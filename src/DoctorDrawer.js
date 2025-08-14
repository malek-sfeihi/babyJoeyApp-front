import React, { useContext } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Image, Alert } from 'react-native';

import EnfantScreenDStack from './EnfantScreenDStack';
import HealthListDStack from './HealthListDStack';
import { AuthContext } from './AuthContext'; 
import { navigationRef } from './navigationRef'; 
import CustomDrawerContent from './CustomDrawerContent'; 
import MessagingStack from './MessagingStack'; // Import du stack de messagerie 

const Drawer = createDrawerNavigator();

export default function DoctorDrawer() {
  const { logout } = useContext(AuthContext); 

  const handleLogout = () => {
    Alert.alert('Déconnexion', 'Êtes-vous sûr de vouloir vous déconnecter ?', [
      { text: 'Annuler' },
      {
        text: 'Confirmer',
        onPress: async () => {
          await logout(); // ✅ met à jour le contexte
          navigationRef.reset({
            index: 0,
            routes: [{ name: 'AuthScreen' }],
          });
        },
      },
    ]);
  };

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
          screenOptions={{
            headerShown: true,
            drawerStyle: {
              width: 80, // 💡 drawer étroit
            },
            drawerType: 'slide', // ou 'front'
            drawerActiveTintColor: '#000',
            drawerInactiveTintColor: '#666',
            drawerLabelStyle: {
              display: 'none', // 💡 on masque les labels
            },
          }}
    >
      <Drawer.Screen
        name="Liste Enfants"
        component={EnfantScreenDStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./kid.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(84, 34, 13, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Liste visites"
        component={HealthListDStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./heart-beat.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 28, 51, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
              name="Messages"
              component={MessagingStack}
              options={{
                drawerIcon: () => 
                <Image source={require("./messaging.png")} style={{ width: 30, height: 30 }} />,
                 drawerActiveBackgroundColor: 'rgba(28, 198, 82, 0.2)', // ou une autre couleur transparente
                 drawerInactiveBackgroundColor: 'transparent',
  
              }}
            />
      <Drawer.Screen
        name="Logout"
        component={() => null}
        options={{
          drawerIcon: () => (
            <Image source={require('./logout.png')} style={{ width: 30, height: 30 }} />
          ),
           drawerActiveBackgroundColor: 'rgba(42, 28, 198, 0.2)', // ou une autre couleur transparente
           drawerInactiveBackgroundColor: 'transparent',
  
        }}
        listeners={{
          drawerItemPress: (e) => {
            e.preventDefault();
            handleLogout();
          },
        }}
      />
    </Drawer.Navigator>
  );
}
