import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const wait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

const UpdateActivityA = ({ route, navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [imageActiviteU, setImageActiviteU] = useState(route.params.paramKey.imageActivite);
  const [nameActiviteU, setNameActiviteU] = useState(route.params.paramKey.nameActivite);
  const [id] = useState(route.params.paramKey.id);

  const handleClickU = async () => {
    const formData = new FormData();
    formData.append('nameActivite', nameActiviteU);

    if (imageActiviteU && imageActiviteU.startsWith('file://')) {
      const fileName = imageActiviteU.split('/').pop();
      const match = /\.(\w+)$/.exec(fileName ?? '');
      const fileType = match ? `image/${match[1]}` : `image`;

      formData.append('imageActivite', {
        uri: imageActiviteU,
        name: fileName,
        type: fileType,
      });
    }

    try {
      const response = await fetch(`http://192.168.1.17:8080/api/updateactivity/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const data = await response.json();
      Alert.alert('Succès', 'Activité modifiée avec succès');
      navigation.navigate('ActivityA');
      setRefreshing(true);
      wait(100).then(() => setRefreshing(false));
    } catch (error) {
      console.error('Erreur :', error);
      Alert.alert('Erreur', 'Échec de la modification');
    }
  };

  const showImagePicker = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Accès refusé", "Impossible d'accéder à la galerie");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    if (!result.cancelled) setImageActiviteU(result.assets[0].uri);
  };

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Accès refusé", "Impossible d'accéder à la caméra");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
    });
    if (!result.cancelled) setImageActiviteU(result.assets[0].uri);
  };

  return (
    <ScrollView style={{ backgroundColor: '#F9F9FB' }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={styles.container}>
          <Text style={styles.title}>Modifier l'activité</Text>

          <Text style={styles.label}>Nom de l'activité</Text>
          <TextInput
            style={styles.input}
            placeholder="Modifier le nom"
            placeholderTextColor="#aaa"
            onChangeText={setNameActiviteU}
            value={nameActiviteU}
          />

          <View style={styles.imagePreview}>
            {imageActiviteU ? (
              <Image source={{ uri: imageActiviteU }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.placeholderText}>Aperçu de l'image</Text>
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

          <TouchableOpacity style={styles.updateBtn} onPress={handleClickU}>
            <Text style={styles.updateText}>✅ Modifier</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default UpdateActivityA;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F9F9FB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3D3D3D',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#444',
  },
  input: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderColor: '#E2E2E2',
    borderWidth: 1,
    marginBottom: 20,
  },
  imagePreview: {
    alignItems: 'center',
    marginBottom: 16,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 16,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 16,
    backgroundColor: '#EEE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#AAA',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 30,
  },
  pickBtn: {
    flex: 1,
    backgroundColor: '#AED6F1',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: {
    color: '#333',
    fontWeight: 'bold',
  },
  updateBtn: {
    backgroundColor: '#58D68D',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  updateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
