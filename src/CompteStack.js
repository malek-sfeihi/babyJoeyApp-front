// CompteStack.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Compte from './Compte';
import ListParent from './ListParent';
import ListEnfant from './ListEnfant';
import ListMedcin from './ListMedcin';
import ListEnsiengant from './ListEnsiengant';
import AddParent from './AddParent';
import CompteDetailParent from './CompteDetail';
import UpdateCompte from './UpdateCompte';
import CompteDetailMedcin from './CompteDetailMedcin';
import FicheEnfantP from './FicheEnfantP';
import AddEnfant from './AddEnfant';
import AddFacture from './AddFacture';

const Stack = createStackNavigator();

export default function CompteStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Compte" component={Compte} options={{ headerShown: false }} />
      <Stack.Screen name="ListParent" component={ListParent} options={{ headerShown: false }} />
  <Stack.Screen name="ListEnfant" component={ListEnfant} options={{ headerShown: false }} />
      <Stack.Screen name="ListMedcin" component={ListMedcin} options={{ headerShown: false }}/>
      <Stack.Screen name="ListEnsiengant" component={ListEnsiengant} options={{ headerShown: false }} />
      <Stack.Screen name="AddParent" component={AddParent} options={{ headerShown: false }} />
      <Stack.Screen name="CompteDetailParent" component={CompteDetailParent} options={{ headerShown: false }} />
      <Stack.Screen name="CompteDetailMedcin" component={CompteDetailMedcin} options={{ headerShown: false }} />
      <Stack.Screen name="UpdateCompte" component={UpdateCompte} options={{ headerShown: false }} />
      <Stack.Screen name="FicheEnfant" component={FicheEnfantP} options={{ headerShown: false }} />
      <Stack.Screen name="AddEnfant" component={AddEnfant} options={{ headerShown: false }} />
      <Stack.Screen name="AddFacture" component={AddFacture} options={{ headerShown: false }} />


    </Stack.Navigator>
  );
}
