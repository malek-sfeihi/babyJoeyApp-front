import { StatusBar } from "expo-status-bar";
import React, { useState, useContext } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { TextInput } from "react-native-paper";
import Loader from "./Loader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthContext } from "./AuthContext";

import { registerForPushNotificationsAsync } from "./pushNotifications"; // ⚠️ chemin à adapter si besoin

const AuthScreen = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errortext, setErrortext] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const { login } = useContext(AuthContext);

  const LoginData = async () => {
    setErrortext("");
    if (!username || !password) {
      Alert.alert("Champs manquants", "Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://192.168.1.17:8080/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const responseJson = await response.json();
      setLoading(false);

      const userRoles = responseJson.roles || [];
      const role = userRoles.find((r) =>
        ["ROLE_ADMIN", "ROLE_DOCTEUR", "ROLE_PARENT", "ROLE_ENSEIGNANT"].includes(r)
      );

      if (role) {
        await AsyncStorage.setItem("username", responseJson.username);
        await AsyncStorage.setItem("userId", responseJson.id.toString());
        login(role, responseJson.id);

        // 🎯 Enregistrer le token Expo automatiquement
        await registerAndSendToken(responseJson.id);
      } else {
        setErrortext("Rôle inconnu ou non autorisé.");
        Alert.alert("Erreur", "Veuillez vérifier vos identifiants.");
      }
    } catch (error) {
      console.error("Erreur Auth :", error);
      setLoading(false);
      setErrortext("Erreur de connexion au serveur.");
    }
  };

  const registerAndSendToken = async (userId) => {
    const token = await registerForPushNotificationsAsync();
    console.log("📱 Token après login :", token);

    if (token && userId) {
      try {
        const res = await fetch(`http://192.168.1.17:8080/api/users/${userId}/push-token`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const resultText = await res.text();
        console.log("📡 Token enregistré automatiquement :", resultText);
      } catch (err) {
        console.error("❌ Erreur envoi token après login :", err);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Loader loading={loading} />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, width: "100%" }}
      >
        <ScrollView contentContainerStyle={styles.inner}>
          <View style={styles.logoContainer}>
            <Image
              source={require("./Kangorou.jpg.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.title}>Bienvenue 👋</Text>
            <Text style={styles.subtitle}>
              Connectez-vous pour accéder au suivi des enfants
            </Text>
          </View>

          <View style={styles.formContainer}>
            <TextInput
              label="Nom d'utilisateur"
              mode="outlined"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
              placeholder="Nom d'utilisateur"
              placeholderTextColor="#aaa"
              right={<TextInput.Icon name="account" color="#5678FF" />}
              activeOutlineColor="#5678FF"
              outlineColor="#c3d0ff"
            />

            <TextInput
              label="Mot de passe"
              mode="outlined"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!passwordVisible}
              placeholder="Mot de passe"
              placeholderTextColor="#aaa"
              style={styles.input}
              right={
                <TextInput.Icon
                  name={passwordVisible ? "eye-off" : "eye"}
                  onPress={() => setPasswordVisible(!passwordVisible)}
                  color="#5678FF"
                />
              }
              activeOutlineColor="#5678FF"
              outlineColor="#c3d0ff"
            />

            {errortext ? <Text style={styles.errorText}>{errortext}</Text> : null}

            <TouchableOpacity
              style={styles.loginButton}
              onPress={LoginData}
              activeOpacity={0.8}
            >
              <Text style={styles.loginButtonText}>Connexion</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f7ff",
  },
  inner: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 35,
  },
  logo: {
    width: 200, // ← Augmenté
    height: 110, // ← Augmenté
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  subtitle: {
    fontSize: 14,
    color: "#7f8c8d",
    textAlign: "center",
    marginTop: 4,
  },
  formContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#cfd9ff",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  input: {
    marginBottom: 20,
    backgroundColor: "#fff",
    fontSize: 15,
  },
  loginButton: {
    backgroundColor: "#5678FF",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#5678FF",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 6,
    marginTop: 5,
  },
  loginButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 1.1,
  },
  errorText: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
    fontSize: 13,
  },
});

export default AuthScreen;
