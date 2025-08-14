import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Image,
  Text,
  TextInput,
  Platform
} from 'react-native';
import { Button, Card } from 'react-native-paper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Health = ({ route }) => {
  const [username, setUsername] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [fetchdata, setFetchdata] = useState([]);
  const [idE, setIdE] = useState(route.params.paramKey);
  const [Temperature, setTemperature] = useState('');
  const [Mouth, setMouth] = useState('');
  const [ears, setEars] = useState('');
  const [nose, setNose] = useState('');
  const [vaccin, setVaccin] = useState('');
  const [Description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  useEffect(() => {
    const readData = async () => {
      try {
        const username = await AsyncStorage.getItem('username');
        setUsername(username);
      } catch (e) {
        alert('Failed to fetch the data from storage');
      }
    };
    const date = new Date().getDate();
    const month = months[new Date().getMonth()];
    const year = new Date().getFullYear();
    setCurrentDate(`${date}/${month}/${year}`);
    readData();
    fetchDataById(idE);
  }, []);

  async function fetchDataById(id) {
    fetch(`http://192.168.1.20:8080/api/enfant/${id}`)
      .then((response) => response.json())
      .then((responseJson) => {
        setFetchdata(responseJson);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  const Addvisite = async () => {
    let formData = new FormData();
    formData.append('Temperature', Temperature);
    formData.append('dateVisite', currentDate);
    formData.append('Mouth', Mouth);
    formData.append('vaccin', vaccin);
    formData.append('ears', ears);
    formData.append('nose', nose);
    formData.append('Description', Description);
    formData.append('idEnfant', idE);

    const requestOptions = {
      method: 'POST',
      body: formData
    };

    setLoading(true);
    fetch('http://192.168.1.20:8080/api/newvisite/', requestOptions)
      .then(response => response.json())
      .then(data => {
        alert(username + ' visite added');
        setLoading(false);
      });
  };

  return (
    <KeyboardAwareScrollView
      style={styles.scrollView}
      extraScrollHeight={Platform.OS === 'ios' ? 100 : 120}
      enableOnAndroid={true}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerContainer}>
        <Text style={styles.dateText}>{currentDate}</Text>
      </View>

      <View style={styles.profileContainer}>
        <Image source={{ uri: fetchdata.imageEnfant }} style={styles.profileImage} />
        <View style={styles.infoTextContainer}>
          <Text style={styles.infoText}>Nom : {fetchdata.nom}</Text>
          <Text style={styles.infoText}>Prénom : {fetchdata.prenon}</Text>
          <Text style={styles.infoText}>Date de naissance : {fetchdata.dateNaissance}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <Card style={styles.card}>
        <View style={styles.inputRow}>
          <Image source={require('./temperature.png')} style={styles.icon} />
          <TextInput
            onChangeText={setTemperature}
            value={Temperature}
            placeholder='Température'
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Image source={require('./mouth.png')} style={styles.icon} />
          <TextInput
            onChangeText={setMouth}
            value={Mouth}
            placeholder='Bouche'
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Image source={require('./ear.png')} style={styles.icon} />
          <TextInput
            onChangeText={setEars}
            value={ears}
            placeholder='Oreilles'
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Image source={require('./nose.png')} style={styles.icon} />
          <TextInput
            onChangeText={setNose}
            value={nose}
            placeholder='Nez'
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Image source={require('./injection.png')} style={styles.icon} />
          <TextInput
            onChangeText={setVaccin}
            value={vaccin}
            placeholder='Vaccins'
            style={styles.input}
          />
        </View>

        <View style={styles.inputRow}>
          <Image source={require('./notes.png')} style={styles.icon} />
          <TextInput
            onChangeText={setDescription}
            value={Description}
            placeholder='Description'
            multiline
            style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
          />
        </View>

        <Button
          mode='contained'
          onPress={Addvisite}
          loading={loading}
          style={styles.submitButton}
        >
          Ajouter
        </Button>
      </Card>
    </KeyboardAwareScrollView>
  );
};

export default Health;

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: '#FFFDF4',
    padding: 16,
    flex: 1,
  },
  headerContainer: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  dateText: {
    fontSize: 12,
    color: '#F18062',
    fontStyle: 'italic',
    backgroundColor: '#FFF6DA',
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 75,
    height: 75,
    borderRadius: 20,
    marginRight: 16,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  divider: {
    height: 2,
    backgroundColor: '#C4C4C4',
    marginVertical: 20,
    borderRadius: 2,
  },
  card: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FAF7F0',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: {
    width: 30,
    height: 30,
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 14,
    color: '#000',
  },
  submitButton: {
    marginTop: 24,
    backgroundColor: '#FFB703',
    borderRadius: 10,
    paddingVertical: 6,
  },
});
