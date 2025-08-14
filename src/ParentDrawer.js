import {React, useContext} from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Image, Alert } from 'react-native';


import CustomDrawerContent from './CustomDrawerContent'; 

import ListeEnfantsParentStacK from './ListEnfantParentStack';
import ActivityParent from './ActivityParent';
import RepasParent from './RepasParent';
import MediaScreenStackParent from './MediaScreenStackParent';
import HealthParent from './HealthParent';
import PaymentParent from './PaymentParent';
import { AuthContext } from './AuthContext';
import ChatScreen from './ChatScreen';
import CommentParentStack from './CommentParentStack';
import MessagingStack from './MessagingStack'; 
import FicheEnfant from './FicheEnfant';

const Drawer = createDrawerNavigator();

export default function ParentDrawer() {
 
   const { logout } = useContext(AuthContext);
 
  const handleLogout = () => { 
     Alert.alert('Logout', 'Êtes-vous sûr de vouloir vous déconnecter ?', [
       { text: 'Annuler' },
       {
         text: 'Confirmer',
         onPress: async () => {
           await logout();
           navigation.replace('AuthScreen'); 
         },
       },
     ]);
   };
 
 

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerStyle: { width: 80 },
        drawerType: 'slide',
        drawerLabelStyle: { display: 'none' },
       
      }}
    >

      <Drawer.Screen
        name="Planning"
        component={ListeEnfantsParentStacK}
        options={{
          drawerIcon: () => (
            <Image source={require('./time.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(155, 28, 198, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
   {/*   <Drawer.Screen
        name="Meal"
        component={RepasParent}
        options={{
          drawerIcon: () => (
            <Image source={require('./restaurant.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 195, 28, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      /> */}
      <Drawer.Screen
        name="Activités du jour"
        component={ActivityParent}
        options={{
          drawerIcon: () => (
            <Image source={require('./hand.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 28, 175, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Comments"
        component={CommentParentStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./comment.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(28, 198, 173, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Gallerie"
        component={MediaScreenStackParent}
        options={{
          drawerIcon: () => (
            <Image source={require('./cam.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(48, 28, 198, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Conversations"
        component={MessagingStack}
        options={{
          drawerIcon: () => <Image source={require("./messaging.png")} style={{ width: 30, height: 30 }} />,
        }}
      />
      <Drawer.Screen
        name="Visite médecin"
        component={HealthParent}
        options={{
          drawerIcon: () => (
            <Image source={require('./heart-beat.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 28, 51, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Liste des factures"
        component={PaymentParent}
        options={{
          drawerIcon: () => (
            <Image source={require('./calculator.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 130, 28, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />

      <Drawer.Screen
        name="Chat Bot"
        component={ChatScreen}
        options={{
          drawerIcon: () => (
            <Image source={require('./robot.png')} style={{ width: 40, height: 40 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 28, 73, 0.2)', // ou une autre couleur transparente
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
       listeners={({ }) => ({
         drawerItemPress: (e) => {
           e.preventDefault();
           handleLogout(); // Appel sans paramètre
         },
       })}
     
     />
    </Drawer.Navigator>
  );
}
