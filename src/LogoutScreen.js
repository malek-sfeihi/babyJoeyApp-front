import React, { useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LogoutScreen = ({ navigation }) => {
  useEffect(() => {
    Alert.alert("Déconnexion", "Voulez-vous vous déconnecter ?", [
      { text: "Annuler", onPress: () => navigation.goBack() },
      {
        text: "Confirmer", onPress: async () => {
          await AsyncStorage.clear();
          navigation.replace("Auth");
        }
      }
    ]);
  }, []);

  return null;
};

export default LogoutScreen;
