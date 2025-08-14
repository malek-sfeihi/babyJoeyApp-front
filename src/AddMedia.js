import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Video } from 'expo-av';

function AddMedia({ navigation }) {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [pickedImagePath, setPickedImagePath] = useState('');
  const [pickedVideoPath, setPickedVideoPath] = useState('');
  const video = useRef(null);
  const [status, setStatus] = useState({});
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const date = new Date();
    const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
    setCurrentDate(formattedDate);
  }, []);

  const pickMedia = async (isVideo = false, fromCamera = false) => {
    const permissionResult = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert('Permission refusée !');
      return;
    }

    const options = {
      mediaTypes: isVideo
        ? ImagePicker.MediaTypeOptions.Videos
        : ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    };

    const result = fromCamera
      ? await ImagePicker.launchCameraAsync(options)
      : await ImagePicker.launchImageLibraryAsync(options);

    if (!result.cancelled) {
      isVideo
        ? setPickedVideoPath(result.assets[0].uri)
        : setPickedImagePath(result.assets[0].uri);
    }
  };

  const Addmedia = async () => {
    if (!titre.trim() || !description.trim() || !pickedImagePath || !pickedVideoPath) {
      Alert.alert('⚠️ Veuillez remplir tous les champs et sélectionner les médias.');
      return;
    }

    const imageFileName = pickedImagePath.split('/').pop();
    const imageExt = /\.(\w+)$/.exec(imageFileName ?? '');
    const imageType = imageExt ? `image/${imageExt[1]}` : `image`;

    const videoFileName = pickedVideoPath.split('/').pop();
    const videoExt = /\.(\w+)$/.exec(videoFileName ?? '');
    const videoType = videoExt ? `video/${videoExt[1]}` : `video`;

    let formData = new FormData();
    formData.append('date', currentDate);
    formData.append('titre', titre);
    formData.append('description', description);
    formData.append('gallerie', {
      uri: pickedImagePath,
      name: imageFileName,
      type: imageType,
    });
    formData.append('video', {
      uri: pickedVideoPath,
      name: videoFileName,
      type: videoType,
    });

    try {
      const response = await fetch('http://192.168.1.20:8080/api/newmedia', {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        body: formData,
      });

      const data = await response.json();
      Alert.alert('✅ Média ajouté avec succès');
      navigation.navigate('MediaScreen');
    } catch (error) {
      Alert.alert('❌ Erreur lors de l\'ajout');
      console.error(error);
    }
  };

  return (
    <ScrollView>
      <View style={styles.page}>
        <View style={styles.container}>
          <Text style={styles.title}>Ajouter un Media</Text>

          <TextInput
            style={styles.input}
            placeholder="Titre"
            value={titre}
            onChangeText={setTitre}
          />

          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Description"
            multiline
            value={description}
            onChangeText={setDescription}
          />

          {pickedImagePath !== '' && (
            <Image source={{ uri: pickedImagePath }} style={styles.mediaPreview} />
          )}

          {pickedVideoPath !== '' && (
            <Video
              ref={video}
              style={styles.video}
              source={{ uri: pickedVideoPath }}
              useNativeControls
              resizeMode="contain"
              isLooping
              onPlaybackStatusUpdate={setStatus}
            />
          )}

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.button} onPress={() => pickMedia(false, false)}>
              <Text style={styles.buttonText}>📁 Image</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => pickMedia(false, true)}>
              <Text style={styles.buttonText}>📸 Caméra</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.button} onPress={() => pickMedia(true, false)}>
              <Text style={styles.buttonText}>🎞️ Vidéo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => pickMedia(true, true)}>
              <Text style={styles.buttonText}>📹 Caméra Vidéo</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={Addmedia}>
            <Text style={styles.addButtonText}>✅ Ajouter Media</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: '#B0BEC5', marginTop: 10 }]}
            onPress={() => navigation.navigate('MediaScreen')}
          >
            <Text style={styles.addButtonText}>❌ Annuler</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

export default AddMedia;

const styles = StyleSheet.create({
  page: {
    padding: 16,
    backgroundColor: '#F9F9FB',
  },
  container: {
    marginTop: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderColor: '#ccc',
    borderWidth: 1,
  },
  mediaPreview: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 12,
  },
  video: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#AED6F1',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#58D68D',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
