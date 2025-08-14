import React, { useState,useEffect } from 'react';
import { View, Text, StyleSheet, Image, Button,TextInput,ScrollView } from 'react-native';
 
import * as ImagePicker from 'expo-image-picker';
import { NavigationContainer } from '@react-navigation/native';

function AddAct({navigation}) {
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
  const [nameActivite,setNameActivite] = useState('')
let formData = new FormData();
        formData.append('nameActivite',nameActivite);
        formData.append('imageActivite',pickedImagePath);

    const requestOptions = {
        method: 'POST',
        body: formData,

    };
        const AddActivity = async () =>{
          fetch('http://192.168.1.20:8080/api/newactivity', requestOptions)
        .then(response => response.json())
        .then(data => {

          // this is the data we get after putting our data, do whatever you want with this data
          console.log(data)
          alert('activity added')
          navigation.navigate('ActivityE');}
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
    <Text style={styles.label}>Nom : </Text>
    <TextInput
            style={styles.input}
            onChangeText={nameActivite => setNameActivite(nameActivite)}
            value={nameActivite}
          />
      
    <View style={styles.screen}>
      <View style={styles.buttonContainer}>
        <Button onPress={showImagePicker} title="Select an image" />
        <Button onPress={openCamera} title="Open camera" />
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
          onPress={AddActivity}
        />
      </View>
    </View>
    </View>
    </View>
    </ScrollView>
  );
}

export default AddAct;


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
// Example to Pick and Upload files in React Native
// https://aboutreact.com/file-uploading-in-react-native/
 
// Import React
/*import React, { useState } from 'react';
// Import core components
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,TextInput
} from 'react-native';
 
// Import Document Picker
import * as DocumentPicker from 'expo-document-picker';
 
const AddAct = () => {
  const [singleFile, setSingleFile] = useState(null);
  const [nameActivite,setNameActivite] = useState('')

  const uploadImage = async () => {
    // Check if any file is selected or not
    if (singleFile != null) {
      // If file selected then create FormData
      const fileToUpload = singleFile;
      const data = new FormData();
    data.append('nameActivite', nameActivite);
      data.append('file_attachment', fileToUpload);
      // Please change file upload URL
      let res = await fetch(
        'http://192.168.43.75:8080/api/newactivity',
        {
          method: 'post',
          body: data,
          headers: {
            'Content-Type': 'multipart/form-data; ',
          },
        }
      );
      let responseJson = await res.json();
      if (responseJson.status == 1) {
        alert('Upload Successful');
      }
    } else {
      // If no file selected the show alert
      alert('Please Select File first');
    }
  };
 
  const selectFile = async () => {
    // Opening Document Picker to select one file
    try {
      const res = await DocumentPicker.pick({
        // Provide which type of file you want user to pick
        type: [DocumentPicker.types.allFiles],
        // There can me more options as well
        // DocumentPicker.types.allFiles
        // DocumentPicker.types.images
        // DocumentPicker.types.plainText
        // DocumentPicker.types.audio
        // DocumentPicker.types.pdf
      });
      // Printing the log realted to the file
      console.log('res : ' + JSON.stringify(res));
      // Setting the state to show single file attributes
      setSingleFile(res);
    } catch (err) {
      setSingleFile(null);
      // Handling any exception (If any)
      if (DocumentPicker.isCancel(err)) {
        // If user canceled the document selection
        alert('Canceled');
      } else {
        // For Unknown Error
        alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    }
  };
  return (
    <View style={styles.mainBody}>
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontSize: 30, textAlign: 'center' }}>
          React Native File Upload Example
        </Text>
        <Text
          style={{
            fontSize: 25,
            marginTop: 20,
            marginBottom: 30,
            textAlign: 'center',
          }}>
          www.aboutreact.com
        </Text>

      </View>
      <Text style={styles.label}>Nom </Text>
    <TextInput
            style={styles.input}
            onChangeText={nameActivite => setNameActivite(nameActivite)}
            value={nameActivite}
          />
      {/*Showing the data of selected Single file*//*}
      /*{singleFile != null ? (
        <Text style={styles.textStyle}>
          File Name: {singleFile.name ? singleFile.name : ''}
          {'\n'}
          Type: {singleFile.type ? singleFile.type : ''}
          {'\n'}
          File Size: {singleFile.size ? singleFile.size : ''}
          {'\n'}
          URI: {singleFile.uri ? singleFile.uri : ''}
          {'\n'}
        </Text>
      ) : null}
      <TouchableOpacity
        style={styles.buttonStyle}
        activeOpacity={0.5}
        onPress={selectFile}>
        <Text style={styles.buttonTextStyle}>Select File</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.buttonStyle}
        activeOpacity={0.5}
        onPress={uploadImage}>
        <Text style={styles.buttonTextStyle}>Upload File</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  buttonStyle: {
    backgroundColor: '#307ecc',
    borderWidth: 0,
    color: '#FFFFFF',
    borderColor: '#307ecc',
    height: 40,
    alignItems: 'center',
    borderRadius: 30,
    marginLeft: 35,
    marginRight: 35,
    marginTop: 15,
  },
  buttonTextStyle: {
    color: '#FFFFFF',
    paddingVertical: 10,
    fontSize: 16,
  },
  textStyle: {
    backgroundColor: '#fff',
    fontSize: 15,
    marginTop: 16,
    marginLeft: 35,
    marginRight: 35,
    textAlign: 'center',
  },  label: {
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
 
export default AddAct;*/
/*import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableOpacity,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";

const UploadFile = () => {

const [imageActivite,setImageActivite] = useState([])

  const pickDocument = async () => {
    let result = await DocumentPicker.getDocumentAsync({});
    console.log(result.name
      );
    setImageActivite(result);
  };
  function readFileDataAsBase64(imageActivite) {
    const file = imageActivite;

    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (imageActivite) => {
            resolve(imageActivite.result);
        };

        reader.onerror = (err) => {
            reject(err);
        };

        reader.readAsDataURL(file);
    });
}
  return (
    <View style={styles.background}>
      <Text style={styles.file}>Upload CSV File</Text>
      <View style={styles.button}>
        <TouchableOpacity>
          <Button
            title="upload your file"
            color="black"
            onPress={pickDocument}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    backgroundColor:
      "radial-gradient(ellipse at left bottom,    rgb(163, 237, 255) 0%,    rgba(57, 232, 255, 0.9) 59%,    rgba(48, 223, 214, 0.9) 100% )",
  },
  file: {
    color: "black",
    marginHorizontal: 145,
  },
  button: {
    marginHorizontal: 60,
  },
});

export default UploadFile;*/