import {React, useContext} from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Image, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext, useAuth } from './AuthContext'
// Composants
import CustomDrawerContent from './CustomDrawerContent';
import { CommonActions } from '@react-navigation/native' // <- ton composant custom
import MediaStack from './MediaStack';
import ActivityAstack from './ActivityAstack';

import EnfantStack from './EnfantStack';
import HealthStack from './HealthStack';
import CommentStack from './CommentStack';
import PlanningStack from './PlanningStack';
import PaymentStack from './PaymentStack';
import MealStack from './MealStack';
import CompteStack from './CompteStack';
import MessagingStack from './MessagingStack'; // Import du stack de messagerie

const Drawer = createDrawerNavigator();

export default function TeacherDrawer() {
 

  const { logout } = useContext(AuthContext);

 const handleLogout = () => { // Retirez le paramètre navigation
    Alert.alert('Logout', 'Êtes-vous sûr de vouloir vous déconnecter ?', [
      { text: 'Annuler' },
      {
        text: 'Confirmer',
        onPress: async () => {
          await logout();
          navigation.replace('AuthScreen'); // Utilisez navigation du hook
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
        name="PlanningA"
        component={PlanningStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./time.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="MealScreen"
        component={MealStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./restaurant.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="MediaScreen"
        component={MediaStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./camera.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="ActivityA"
        component={ActivityAstack}
        options={{
          drawerIcon: () => (
            <Image source={require('./hand.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="Compte"
        component={CompteStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./user.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="EnfantScreen"
        component={EnfantStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./kid.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="HealthA"
        component={HealthStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./heart-beat.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="CommentScreenA"
        component={CommentStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./comment.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />
      <Drawer.Screen
        name="PaymentA"
        component={PaymentStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./calculator.png')} style={{ width: 30, height: 30 }} />
          ),
        }}
      />

      <Drawer.Screen
              name="Messages"
              component={MessagingStack}
              options={{
                drawerIcon: () => <Image source={require("./messaging.png")} style={{ width: 30, height: 30 }} />,
              }}
            />
    
      <Drawer.Screen
  name="Logout"
  component={() => null}
  options={{
    drawerIcon: () => (
      <Image source={require('./logout.png')} style={{ width: 30, height: 30 }} />
    ),
  }}
  listeners={({ navigation }) => ({
    drawerItemPress: (e) => {
      e.preventDefault();
      handleLogout(); // Appel sans paramètre
    },
  })}

/>

    
    </Drawer.Navigator>
  );
}
