import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Constants from 'expo-constants';

const UpdatePlanning = ({ route, navigation }) => {
  const [id] = useState(route.params.paramKey.id);
  const [dateariveplanning] = useState(route.params.paramKey.dateariveplanning);
  const [datedepartplanning, setDateDepart] = useState(route.params.paramKey.datedepartplanning);
  const [id_enfant] = useState(route.params.paramKey.id_enfant);

  const handleClickU = async () => {
    let formData = new FormData();
    formData.append('id_enfant', id_enfant);
    formData.append('datedepartplanning', datedepartplanning);
    formData.append('dateariveplanning', dateariveplanning);

    await fetch(`http://192.168.1.17:8080/api/updateplanning/${id}`, {
      method: 'PUT',
      body: formData,
    })
      .then(res => res.json())
      .then(() => {
        alert('Sortie enregistrée 🎉');
        navigation.navigate('PlanningA');
      });
  };

  return (
    <ScrollView style={{ backgroundColor: '#fdf2f8' }}>
      <View style={styles.row}>
  

        <View style={styles.container}>
          <Text style={styles.title}>Enregistrement sortie</Text>

          <Text style={styles.label}>🕒 Heure de sortie</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 16:30"
            placeholderTextColor="#9ca3af"
            value={datedepartplanning}
            onChangeText={setDateDepart}
          />

          <TouchableOpacity style={styles.button} onPress={handleClickU}>
            <Text style={styles.buttonText}>✅ Ajouter la sortie</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default UpdatePlanning;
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
