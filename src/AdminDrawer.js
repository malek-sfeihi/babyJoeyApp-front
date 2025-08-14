import {React, useContext} from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Image, Alert } from 'react-native';
import { AuthContext, useAuth } from './AuthContext'
// Composants
import CustomDrawerContent from './CustomDrawerContent';
import MediaStack from './MediaStack';
import ActivityAstack from './ActivityAstack';
import EnfantStack from './EnfantStack';
import HealthStack from './HealthStack';
import CommentStack from './CommentStack';
import PlanningStack from './PlanningStack';
import PaymentStack from './PaymentStack';
import MealStack from './MealStack';
import CompteStack from './CompteStack';
import MessagingStack from './MessagingStack'; // Assurez-vous que ce chemin est correct


const Drawer = createDrawerNavigator();

export default function AdminDrawer() {
 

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
        name="Planning Des enfants"
        component={PlanningStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./time.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(155, 28, 198, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      {/*<Drawer.Screen
        name="MealScreen"
        component={MealStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./restaurant.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 195, 28, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      /> */}
      <Drawer.Screen
        name="Événementielles"
        component={MediaStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./cam.png')} style={{ width: 30, height: 30 }} />
          ),
           drawerActiveBackgroundColor: 'rgba(48, 28, 198, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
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
        name="Liste des activités"
        component={ActivityAstack}
        options={{
          drawerIcon: () => (
            <Image source={require('./hand.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 28, 175, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Liste des comptes"
        component={CompteStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./user.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 82, 28, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Liste des enfants"
        component={EnfantStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./kid.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(73, 11, 11, 0.23)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Liste des visites"
        component={HealthStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./heart-beat.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 28, 51, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="CommentScreenA"
        component={CommentStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./comment.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(28, 198, 173, 0.2)', // ou une autre couleur transparente
          drawerInactiveBackgroundColor: 'transparent',
        }}
      />
      <Drawer.Screen
        name="Liste des factures"
        component={PaymentStack}
        options={{
          drawerIcon: () => (
            <Image source={require('./calculator.png')} style={{ width: 30, height: 30 }} />
          ),
          drawerActiveBackgroundColor: 'rgba(198, 130, 28, 0.2)', // ou une autre couleur transparente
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
