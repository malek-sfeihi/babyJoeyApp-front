import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import Constants from 'expo-constants';

const AddPlan = ({ route, navigation }) => {
  const [currentDate, setCurrentDate] = useState('');
  useEffect(() => {
    const now = new Date();
    setCurrentDate(
      `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`
    );
  }, []);

  const [dateariveplanning, setDateArrive] = useState('');
  const [id_enfant] = useState(route.params.paramKey.id);
  const [imageEnfant] = useState(route.params.paramKey.imageEnfant);
  const [nomEnfant] = useState(route.params.paramKey.nom);
  const [prenomEnfant] = useState(route.params.paramKey.prenon);

  const addplan = async () => {
    let formData = new FormData();
    formData.append('idEnfant', id_enfant);
    formData.append('datedepartplanning', '');
    formData.append('dateariveplanning', dateariveplanning);
    formData.append('imageEnfant', imageEnfant);
    formData.append('nomEnfant', nomEnfant);
    formData.append('prenomEnfant', prenomEnfant);
    formData.append('date', currentDate);

    await fetch('http://192.168.1.17:8080/api/newplanning', {
      method: 'POST',
      body: formData,
    })
      .then(res => res.json())
      .then(data => {
        alert('Heure d’arrivée enregistrée 🎉');
        navigation.navigate('PlanningA');
      });
  };

  return (
    <ScrollView style={{ backgroundColor: '#fdf2f8' }}>
      <View style={styles.row}>

        <View style={styles.container}>
          <Text style={styles.title}>Enregistrement arrivée</Text>

          <View style={styles.profileBox}>
            <Image source={{ uri: imageEnfant }} style={styles.avatar} />
            <Text style={styles.name}>{nomEnfant} {prenomEnfant}</Text>
          </View>

          <Text style={styles.label}>🕒 Heure d’arrivée</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 08:30"
            placeholderTextColor="#9ca3af"
            value={dateariveplanning}
            onChangeText={setDateArrive}
          />

          <TouchableOpacity style={styles.button} onPress={addplan}>
            <Text style={styles.buttonText}>➕ Ajouter l’arrivée</Text>
          </TouchableOpacity>

          <Text style={styles.dateText}>📅 {currentDate}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddPlan;
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    paddingTop: Constants.statusBarHeight + 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
  },
  profileBox: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: '#f472b6',
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  label: {
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 8,
    color: '#4b5563',
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    borderColor: '#e5e7eb',
    borderWidth: 1,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#ec4899',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dateText: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 20,
    textAlign: 'right',
  },
});
