import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const wait = timeout => new Promise(resolve => setTimeout(resolve, timeout));

const UpdateMeals = ({ route, navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [nom, setNom] = useState(route.params.paramKey.nom);
  const [description, setDescription] = useState(route.params.paramKey.description);
  const [image, setImage] = useState(route.params.paramKey.image);
  const [id] = useState(route.params.paramKey.id);

  let formData = new FormData();
  formData.append('image', image);
  formData.append('nom', nom);
  formData.append('description', description);

  const requestOptionsU = {
    method: 'PUT',
    body: formData,
  };

  const handleClickU = async (id) => {
    fetch(`http://192.168.1.20:8080/api/repass/${id}`, requestOptionsU)
      .then(response => response.json())
      .then(data => {
        Alert.alert('Succès', 'Repas modifié avec succès 🍽️');
        setRefreshing(true);
        wait(100).then(() => setRefreshing(false));
      });
  };

  const showImagePicker = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission refusée', 'Impossible d’accéder à la galerie.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync();
    if (!result.cancelled) setImage(result.uri);
  };

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission refusée', 'Impossible d’accéder à la caméra.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync();
    if (!result.cancelled) setImage(result.uri);
  };

  return (
    <ScrollView style={{ backgroundColor: '#F8FAFC' }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>

        <View style={styles.container}>
          <Text style={styles.title}>Modifier le repas 🛠️</Text>

          <Text style={styles.label}>Nom du repas</Text>
          <TextInput
            style={styles.input}
            placeholder="Nom"
            placeholderTextColor="#888"
            onChangeText={setNom}
            value={nom}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Description"
            placeholderTextColor="#888"
            multiline
            onChangeText={setDescription}
            value={description}
          />

          <View style={styles.imageSection}>
            {image ? (
              <Image source={{ uri: image }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imageText}>Aperçu du repas</Text>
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

          <TouchableOpacity
            style={styles.saveBtn}
            onPress={() => handleClickU(id)}
          >
            <Text style={styles.saveBtnText}>💾 Modifier le repas</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default UpdateMeals;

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
    borderColor: '#CBD5E0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    marginBottom: 10,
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
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    color: '#A0AEC0',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 30,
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
  saveBtn: {
    backgroundColor: '#38A169',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
