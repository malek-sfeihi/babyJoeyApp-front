import React, { useState,useEffect } from 'react';
import { View, Text, StyleSheet, Image, Button,TextInput,ScrollView } from 'react-native';
 
import * as ImagePicker from 'expo-image-picker';
import { NavigationContainer } from '@react-navigation/native';

function AddMealsE({navigation}) {
  // The path of the picked image
  const [pickedImagePath, setPickedImagePath] = useState('');
  // This function is triggered when the "Select an image" button pressed

  const showImagePicker = async () => {
    // Ask the user for the permission to access the media library 
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("You've refused to allow this appp to access your photos!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync();

    // Explore the result
    console.log(result);

      if (!result.cancelled) {
        setPickedImagePath(result.uri);
        console.log(result.uri);
 
    
    }
    
  }

  // This function is triggered when the "Open camera" button pressed
  const openCamera = async () => {
    // Ask the user for the permission to access the camera
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

    if (permissionResult.granted === false) {
      alert("You've refused to allow this appp to access your camera!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync();

    // Explore the result
    console.log(result);

    if (!result.cancelled) {
      setPickedImagePath(result.uri);
      console.log(result.uri);
  
      
  }
}
const [nom,setNom] = useState('');
const [description,setDescription] = useState('');

let formData = new FormData();
        formData.append('image',pickedImagePath);
        formData.append('nom',nom);
        formData.append('description',description);


    const requestOptions = {
        method: 'POST',
        body: formData,

    };
        const AddRepas = async () =>{
          fetch('http://192.168.1.17:8080/api/newrepas', requestOptions)
        .then(response => response.json())
        .then(data => {

          // this is the data we get after putting our data, do whatever you want with this data
          console.log(data)
          alert('repas added')
          navigation.navigate('MealsScreenE');}
      );
        }
        /*function getBase64(file) {
          var reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = function () {
            console.log(reader.result);
          };
          reader.onerror = function (error) {
            console.log('Error: ', error);
          };
        }*/
  return (
    <ScrollView>
    <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
    <NavScreenE></NavScreenE>
    <View style={styles.container}>
    <Text style={styles.label}>Nom :</Text>
    <TextInput
            style={styles.input}
            onChangeText={nom => setNom(nom)}
            value={nom}
          />
      
      <Text style={styles.label}>Description :</Text>
    <TextInput
            style={styles.input}
            onChangeText={description => setDescription(description)}
            value={description}
          />

    <View style={styles.screen}>
      <View style={styles.buttonContainer}>
        <Button onPress={showImagePicker} title="Gallerie" />
        <Button onPress={openCamera} title="Camera" />
      </View>

      <View style={styles.imageContainer}>
        {
          pickedImagePath !== '' && <Image
            source={{ uri: pickedImagePath }}
            style={styles.image}
          />
        }
      </View>
      <View style={styles.button}>
        <Button
          style={styles.buttonInner}
          color
          title="Ajouter"
          onPress={AddRepas}
        />
      </View>
    </View>
    </View>
    </View>
    </ScrollView>
  );
}

export default AddMealsE;


// Just some styles
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    width: 400,
    flexDirection: 'row',
    justifyContent: 'space-around'
  },
  imageContainer: {
    padding: 30
  },
  image: {
    width: 90,
    height: 90,
    resizeMode: 'cover'
  },
  buttonInner:{
    fontWeight: 'bold',
    fontSize: 150,
    justifyContent: 'center',
  },
  button: {
    marginTop: 40,
    color: 'white',
    height: 40,
    backgroundColor: '#ec5990',
    borderRadius: 4,
  },
  label: {
    fontWeight: 'bold',
    margin: 20,
    marginLeft: 0,
  },input: {
    backgroundColor: 'white',
    height: 40,
    padding: 10,
    borderRadius: 20
  },
});
