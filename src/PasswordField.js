import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { TextInput } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const PasswordField = ({ password, setPassword }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={{ position: "relative", marginBottom: 20 }}>
      <TextInput
        label="Mot de passe"
        mode="outlined"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!passwordVisible}
        placeholder="Mot de passe"
        placeholderTextColor="#aaa"
        style={{
          backgroundColor: "#fff",
          paddingRight: 45,
        }}
        activeOutlineColor="#5678FF"
        outlineColor="#c3d0ff"
      />

      <TouchableOpacity
        onPress={() => setPasswordVisible(!passwordVisible)}
        style={{
          position: "absolute",
          right: 10,
          top: 20,
        }}
      >
        <MaterialCommunityIcons
          name={passwordVisible ? "eye-off" : "eye"}
          size={24}
          color="#5678FF"
        />
      </TouchableOpacity>
    </View>
  );
};

export default PasswordField;
