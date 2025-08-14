
import React, { useState } from 'react';
import {SafeAreaView, StyleSheet, View, Text,Image,TextInput,Button} from 'react-native';
 
import * as ImagePicker from 'expo-image-picker';
import { set } from 'react-hook-form';
const wait = (timeout) => {
  return new Promise(resolve => setTimeout(resolve, timeout));
}
const UpdateMealsE = ({route,navigation}) => {
  const [refreshing, setRefreshing] = React.useState(false);

 
const [nom, setNom] = React.useState(route.params.paramKey.nom);
const [description, setDescription] = React.useState(route.params.paramKey.description);

const [image,setImage] = React.useState(route.params.paramKey.image);
const [id,setId]= React.useState(route.params.paramKey.id);


let formData = new FormData();
        formData.append('image',image);
        formData.append('nom',nom);
        formData.append('description',description);

const requestOptionsU = {
  method: 'PUT',

  body:formData}

const handleClickU = async (id) => {
  fetch(`http://192.168.1.20:8080/api/repass/${id}`, requestOptionsU)
     .then(response => response.json())
     .then(data => {console.log(data)
     alert('Repas modifié')});
     setRefreshing(true);
   wait(100).then(() => setRefreshing(false));
};
const onRefresh = React.useCallback(() => {
setRefreshing(true);

}, []);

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
        setImage(result.uri);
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
    setImage(result.uri);
    console.log(result.uri);

    
}
}

  return (
    <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1}}>
    <NavScreenE></NavScreenE>
          <View style={styles.container}>
        <Text>{id}</Text>
      <Text style={styles.label}>Nom </Text>
    <TextInput
            style={styles.input}
            onChangeText={nom => setNom(nom)}
            defaultValue={nom}
          />
   
   <Text style={styles.label}>description </Text>
    <TextInput
            style={styles.input}
            onChangeText={description => setDescription(description)}
            defaultValue={description}
          />
   
        <View style={styles.screen}>
      <View style={styles.buttonContainer}>
        <Button onPress={showImagePicker} title="Gallerier" />
        <Button onPress={openCamera} title="Camera" />
      </View>

      <View style={styles.imageContainer}>
        {
          image !== '' && <Image
            source={{ uri: image }}
            style={styles.image}
          />
        }
      </View>
      <Button title="modifier"  onPress={()=> {handleClickU(id)}}></Button>
   
      </View>
      </View>
      
    </View>
  );
};
 
export default UpdateMealsE;
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 25,
    textAlign: 'center',
    marginVertical: 10,
  },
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