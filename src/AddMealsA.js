import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

function AddMealsA({ navigation }) {
  const [pickedImagePath, setPickedImagePath] = useState('');
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');

  const showImagePicker = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    Alert.alert('Accès refusé', 'Impossible d’accéder à la galerie');
    return;
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });

  if (!result.canceled && result.assets && result.assets.length > 0) {
    setPickedImagePath(result.assets[0].uri);
  }
};

const openCamera = async () => {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    Alert.alert('Accès refusé', 'Impossible d’accéder à la caméra');
    return;
  }
  const result = await ImagePicker.launchCameraAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });

  if (!result.canceled && result.assets && result.assets.length > 0) {
    setPickedImagePath(result.assets[0].uri);
  }
};

  const AddRepas = async () => {
    if (!pickedImagePath || !nom || !description) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs et sélectionner une image.");
      return;
    }

    const formData = new FormData();
    formData.append('image', {
      uri: pickedImagePath,
      name: 'photo.jpg',
      type: 'image/jpeg',
    });
    formData.append('nom', nom);
    formData.append('description', description);

    try {
      const response = await fetch('http://192.168.1.20:8080/api/newrepas', {
        method: 'POST',
        body: formData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = await response.json();
      Alert.alert('Succès', 'Repas ajouté avec succès !');
      navigation.navigate('MealScreen');
    } catch (error) {
      console.error(error);
      Alert.alert("Erreur", "Échec de l'ajout du repas.");
    }
  };

  return (
    <ScrollView style={{ backgroundColor: '#F8FAFC' }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={styles.container}>
          <Text style={styles.title}>Ajouter un repas 🍽️</Text>

          <Text style={styles.label}>Nom du repas</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex : Couscous royal"
            placeholderTextColor="#999"
            onChangeText={setNom}
            value={nom}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Décris ce plat savoureux"
            placeholderTextColor="#999"
            multiline
            onChangeText={setDescription}
            value={description}
          />

          <View style={styles.imageSection}>
            {pickedImagePath ? (
              <Image source={{ uri: pickedImagePath }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imageText}>Aperçu du plat</Text>
              </View>
            )}
          </View>

          <View style={styles.buttonsRow}>
            <TouchableOpacity style={styles.pickBtn} onPress={showImagePicker}>
              <Text style={styles.btnText}>📁 Galerie</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.pickBtn} onPress={openCamera}>
              <Text style={styles.btnText}>📷 Caméra</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addBtn} onPress={AddRepas}>
            <Text style={styles.addBtnText}>✅ Ajouter le repas</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

export default AddMealsA;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3748',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#FFF',
    borderColor: '#E2E8F0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    fontSize: 14,
  },
  imageSection: {
    marginVertical: 16,
    alignItems: 'center',
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 18,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 18,
    backgroundColor: '#EDF2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    color: '#A0AEC0',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 10,
  },
  pickBtn: {
    flex: 1,
    backgroundColor: '#BEE3F8',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    fontWeight: 'bold',
    color: '#2B6CB0',
  },
  addBtn: {
    backgroundColor: '#48BB78',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

