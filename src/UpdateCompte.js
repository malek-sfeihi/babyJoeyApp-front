import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Button,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Constants from 'expo-constants';

const UpdateCompte = ({ route, navigation }) => {
  const [username, setUsername] = useState(route.params.paramKey.username);
  const [nom, setNom] = useState(route.params.paramKey.nom);
  const [email, setEmail] = useState(route.params.paramKey.email);
  const [prenom, setPrenom] = useState(route.params.paramKey.prenom);
  const [numtel, setNumtel] = useState(route.params.paramKey.numtel);
  const [password, setPassword] = useState(route.params.paramKey.password);
  const [id, setId] = useState(route.params.paramKey.id);

  const handleClickU = async (id) => {
    let formData = new FormData();
    formData.append('username', username);
    formData.append('nom', nom);
    formData.append('prenom', prenom);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('numtel', numtel);

    fetch(`http://192.168.1.20:8080/api/updateuser/${id}`, {
      method: 'PUT',
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        alert('Compte modifié avec succès !');
        navigation.navigate('ListParent');
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.container}>
        <Text style={styles.title}>Modifier le compte</Text>

        <Text style={styles.label}>Nom d'utilisateur</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrer nom d'utilisateur"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Mot de passe</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrer mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrer e-mail"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Nom</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrer nom"
          value={nom}
          onChangeText={setNom}
        />

        <Text style={styles.label}>Prénom</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrer prénom"
          value={prenom}
          onChangeText={setPrenom}
        />

        <Text style={styles.label}>Numéro de téléphone</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrer numéro"
          keyboardType="phone-pad"
          value={numtel}
          onChangeText={setNumtel}
        />

        <TouchableOpacity style={styles.button} onPress={() => handleClickU(id)}>
          <Text style={styles.buttonText}>Modifier</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default UpdateCompte;

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    backgroundColor: '#f4f6f8',
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#008080',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    height: 44,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  button: {
    backgroundColor: '#ec5990',
    marginTop: 30,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
