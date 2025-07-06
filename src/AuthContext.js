import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null); // ROLE_ADMIN, ROLE_PARENT...
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null); // 👈 Ajoute ça


  useEffect(() => {
    // Vérifie si un utilisateur est déjà connecté
    const checkLogin = async () => {
    try {
        const storedRole = await AsyncStorage.getItem('userRole');
        const storedId = await AsyncStorage.getItem('userId'); // ✅ Ajout ici

        if (storedRole) {
          setUserRole(storedRole);
        }
        if (storedId) {
          setUserId(storedId); // ✅ Stocke l'ID
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    checkLogin();
  }, []);

  {/*const login = async (role, id) => {
    setUserRole(role);
    await AsyncStorage.setItem('userRole', role);
    setUserId(id);
    await AsyncStorage.setItem('userId', id.toString); // ✅ Stocke l'ID
  };*/}

  const login = async (role, id) => {
  setUserRole(role);
  setUserId(id);
  await AsyncStorage.setItem('userRole', role);
  await AsyncStorage.setItem('userId', id.toString());
};


  const logout = async () => {
    setUserRole(null);
    await AsyncStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ userRole, login, logout, isLoading, userId }}>
      {children}
    </AuthContext.Provider>
  );
};
