import {
  Button,
  View,
  Image,
  StyleSheet,
  useWindowDimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import Constants from "expo-constants";
import { TextInput } from "react-native-paper";
import * as ImagePicker from "expo-image-picker";
import { Text } from "react-native";

const UpdateEnfant = ({ route, navigation }) => {
  const [nom, setnom] = useState(route.params.paramKey.nom);
  const [prenon, setprenon] = useState(route.params.paramKey.prenon);
  const [dateNaissance, setdateNaissance] = useState(route.params.paramKey.dateNaissance);
  const [numInscription, setnumInscription] = useState(route.params.paramKey.numInscription);
  const [allergie, setallergie] = useState(route.params.paramKey.allergie);
  const [typeAllergie, settypeAllergie] = useState(route.params.paramKey.typeAllergie);
  const [description, setdescription] = useState(route.params.paramKey.description);
  const [idParent] = useState(route.params.paramKey.idParent);
  const [imageEnfant, setimageEnfant] = useState(route.params.paramKey.imageEnfant);
  const [id] = useState(route.params.paramKey.id);



const handleClickU = async (id) => {
  let formData = new FormData();
  formData.append("numInscription", numInscription);
  formData.append("nom", nom);
  formData.append("prenon", prenon);
  formData.append("dateNaissance", dateNaissance);
  formData.append("allergie", allergie);
  formData.append("typeAllergie", typeAllergie);
  formData.append("description", description);

  // ✅ N’ajoute l’image que si c’est un nouveau fichier sélectionné
  if (imageEnfant && imageEnfant.startsWith("file")) {
    let localUri = imageEnfant;
    let filename = localUri.split("/").pop();
    let match = /\.(\w+)$/.exec(filename);
    let type = match ? `image/${match[1]}` : `image`;

    formData.append("imageEnfant", {
      uri: localUri,
      name: filename,
      type,
    });
  }

  try {
    const response = await fetch(
      `http://192.168.1.17:8080/api/updateenfant/${id}`,
      {
        method: "PUT",
        body: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const data = await response.json();
    alert("Enfant modifié avec succès !");
    setTimeout(() => navigation.goBack(), 300);
  } catch (error) {
    console.error("Erreur lors de la modification :", error);
    alert("Échec de la modification");
  }
};

  // Ouvre la galerie
  const showImagePicker = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Vous avez refusé l'accès aux photos !");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.cancelled) {
      setimageEnfant(result.uri);
    }
  };

  // Ouvre la caméra
  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Vous avez refusé l'accès à la caméra !");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });
    if (!result.cancelled) {
      setimageEnfant(result.uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.headerInfo}>
        <Text style={styles.headerText}>Parent: {idParent}</Text>
        <Text style={styles.headerText}>Enfant: {id}</Text>
        <Text style={styles.headerText}>Num inscription: {numInscription}</Text>
      </View>

      <View style={styles.formContainer}>
        {/* Inputs stylés */}
        <TextInput
          label="Nom"
          mode="outlined"
          value={nom}
          onChangeText={setnom}
          style={styles.input}
        />
        <TextInput
          label="Prénom"
          mode="outlined"
          value={prenon}
          onChangeText={setprenon}
          style={styles.input}
        />
        <TextInput
          label="Date de naissance"
          mode="outlined"
          value={dateNaissance}
          onChangeText={setdateNaissance}
          style={styles.input}
        />
        <TextInput
          label="Allergie"
          mode="outlined"
          value={allergie}
          onChangeText={setallergie}
          style={styles.input}
        />
        <TextInput
          label="Type d'allergie"
          mode="outlined"
          value={typeAllergie}
          onChangeText={settypeAllergie}
          style={styles.input}
        />
        <TextInput
          label="Description"
          mode="outlined"
          value={description}
          onChangeText={setdescription}
          style={styles.input}
          multiline
          numberOfLines={3}
        />

        {/* Image + boutons caméra/galerie */}
        <View style={styles.imagePickerContainer}>
          {/* Galerie */}
          <TouchableOpacity onPress={showImagePicker} style={styles.iconLeft}>
            <Image
              source={require("./camera.png")} // remplace par ton icône galerie
              style={styles.iconImage}
            />
          </TouchableOpacity>

          {/* Image dans bulle */}
          <View style={styles.imageBubble}>
            {imageEnfant ? (
              <Image source={{ uri: imageEnfant }} style={styles.image} />
            ) : (
              <Text style={styles.imagePlaceholder}>Aucune image</Text>
            )}
          </View>

          {/* Caméra */}
          <TouchableOpacity onPress={openCamera} style={styles.iconRight}>
            <Image
              source={require("./camera.png")} // remplace par ton icône caméra
              style={styles.iconImage}
            />
          </TouchableOpacity>
        </View>

        {/* Bouton soumettre */}
        <View style={styles.submitBtnContainer}>
          <Button
            title="Modifier l'enfant"
            color="#8e44ad"
            onPress={() => handleClickU(id)}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default UpdateEnfant;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    backgroundColor: "#fff",
  },
  headerInfo: {
    marginBottom: 20,
  },
  headerText: {
    fontWeight: "700",
    fontSize: 18,
    color: "#6c3483",
    marginVertical: 2,
  },
  formContainer: {
    backgroundColor: "#f9f9f9",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  input: {
    marginBottom: 15,
    backgroundColor: "white",
  },
  imagePickerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 25,
  },
  imageBubble: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: "hidden",
    backgroundColor: "#dcdde1",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
    borderWidth: 2,
    borderColor: "#8e44ad",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imagePlaceholder: {
    color: "#999",
    fontSize: 14,
    textAlign: "center",
  },
  iconLeft: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    height: 50,
  },
  iconRight: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    width: 50,
    height: 50,
  },
  iconImage: {
    width: 28,
    height: 28,
    tintColor: "#8e44ad",
  },
  submitBtnContainer: {
    marginTop: 10,
    borderRadius: 10,
    overflow: "hidden",
  },
});
