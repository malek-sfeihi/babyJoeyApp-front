import React, { useState } from 'react';
import {
  View,
  Image,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import Constants from 'expo-constants';
import { TextInput } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';

const AddEnfant = ({ navigation, route }) => {
  const [nom, setNom] = useState('');
  const [prenon, setPrenon] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [numInscription, setNumInscription] = useState('');
  const [allergie, setAllergie] = useState('');
  const [typeAllergie, setTypeAllergie] = useState('');
  const [description, setDescription] = useState('');
  const [idParent, setIdParent] = useState(route.params.paramKey);
  const [pickedImagePath, setPickedImagePath] = useState(null);

  const AddEnfant = async () => {
    try {
      if (!pickedImagePath) {
        alert('Veuillez sélectionner une image.');
        return;
      }

      const localUri = pickedImagePath;
      const filename = localUri.split('/').pop();

      const match = /\.(\w+)$/.exec(filename);
      let type = match ? `image/${match[1].toLowerCase()}` : 'image';
      if (type === 'image/jpg') type = 'image/jpeg';

      const formData = new FormData();
      formData.append('nom', nom);
      formData.append('prenon', prenon);
      formData.append('dateNaissance', dateNaissance);
      formData.append('numInscription', numInscription);
      formData.append('allergie', allergie);
      formData.append('typeAllergie', typeAllergie);
      formData.append('description', description);
      formData.append('idParent', idParent);
      formData.append('imageEnfant', {
        uri: localUri,
        name: filename,
        type: type,
      });

      const response = await fetch('http://192.168.1.17:8080/api/newenfant', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (!response.ok) {
  throw new Error("Erreur serveur");
}


      const data = await response.json();
      console.log(data);
      alert('Enfant ajouté avec succès !');
    } catch (error) {
      console.error('Erreur lors de l’ajout de l’enfant :', error);
      alert('Erreur côté client ou serveur.');
    }
  };

  const showImagePicker = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert("Vous avez refusé l'accès à la galerie.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.cancelled && result.assets && result.assets.length > 0) {
      setPickedImagePath(result.assets[0].uri);
    }
  };

  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      alert("Vous avez refusé l'accès à la caméra.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.cancelled && result.assets && result.assets.length > 0) {
      setPickedImagePath(result.assets[0].uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Ajouter un enfant</Text>
        <Text style={styles.subtitle}>Parent : {idParent}</Text>

        <TextInput
          mode="outlined"
          label="Nom"
          value={nom}
          onChangeText={setNom}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Prénom"
          value={prenon}
          onChangeText={setPrenon}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Date de naissance"
          value={dateNaissance}
          onChangeText={setDateNaissance}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Numéro d'inscription"
          value={numInscription}
          onChangeText={setNumInscription}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Allergie"
          value={allergie}
          onChangeText={setAllergie}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Type d'allergie"
          value={typeAllergie}
          onChangeText={setTypeAllergie}
          style={styles.input}
        />
        <TextInput
          mode="outlined"
          label="Description"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          style={[styles.input, { height: 80 }]}
        />

        <View style={styles.imageContainer}>
          {pickedImagePath ? (
            <Image source={{ uri: pickedImagePath }} style={styles.image} />
          ) : (
            <Text style={styles.imagePlaceholder}>Aucune image sélectionnée</Text>
          )}

          <View style={styles.imageButtons}>
            <TouchableOpacity style={styles.imageButton} onPress={showImagePicker}>
              <Text style={styles.imageButtonText}>Galerie</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.imageButton} onPress={openCamera}>
              <Text style={styles.imageButtonText}>Caméra</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={AddEnfant}>
          <Text style={styles.submitButtonText}>Ajouter</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default AddEnfant;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#008080',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },
  imagePlaceholder: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
  },
  imageButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  imageButton: {
    backgroundColor: '#ec5990',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  imageButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#008080',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
