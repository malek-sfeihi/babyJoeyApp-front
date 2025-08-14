import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Button,
  ScrollView,
} from 'react-native';
import Constants from 'expo-constants';
import { Card } from 'react-native-paper';

const UpdateFacture = ({ route, navigation }) => {
  const [status, setstatus] = useState(route.params.paramKey.status);
  const [contenu, setcontenu] = useState(route.params.paramKey.contenu);
  const [monthlyAmount, setmonthlyAmount] = useState(route.params.paramKey.monthlyAmount);
  const [date, setdate] = useState(route.params.paramKey.date);
  const [id] = useState(route.params.paramKey.id);
  const [idParent] = useState(route.params.paramKey.idParent);

  const handleClickU = async (id) => {
    let formData = new FormData();
    formData.append('status', status);
    formData.append('contenu', contenu);
    formData.append('monthlyAmount', monthlyAmount);
    formData.append('date', date);

    const requestOptionsU = {
      method: 'PUT',
      body: formData,
    };

    fetch(`http://192.168.1.20:8080/api/updatefactpaie/${id}`, requestOptionsU)
      .then((response) => response.json())
      .then((data) => {
        alert('Facture modifiée');
        navigation.navigate('PaymentA');
      });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card} elevation={4}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.paragraph}>🧾 Facture ID : {id}</Text>
          <Text style={styles.paragraph}>👨‍👩‍👧‍👦 ID Parent : {idParent}</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Status</Text>
            <TextInput
              style={styles.input}
              value={status}
              onChangeText={setstatus}
              placeholder="Status"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Montant par mois</Text>
            <TextInput
              style={styles.input}
              value={monthlyAmount}
              onChangeText={setmonthlyAmount}
              placeholder="Montant"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Date</Text>
            <TextInput
              style={styles.input}
              value={date}
              onChangeText={setdate}
              placeholder="JJ/MM/AAAA"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Contenu</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              multiline
              value={contenu}
              onChangeText={setcontenu}
              placeholder="Description"
            />
          </View>
        </ScrollView>
      </Card>

      <View style={styles.buttonContainer}>
        <Button title="✅ Modifier" onPress={() => handleClickU(id)} color="#E29578" />
      </View>
    </View>
  );
};

export default UpdateFacture;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  card: {
    borderRadius: 12,
    backgroundColor: '#FFF7EC',
    padding: 16,
  },
  scroll: {
    paddingBottom: 20,
  },
  paragraph: {
    fontSize: 16,
    color: '#444',
    marginBottom: 8,
  },
  field: {
    marginBottom: 15,
  },
  label: {
    fontWeight: '600',
    fontSize: 16,
    color: '#333',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 10,
    borderColor: '#FFD6A5',
    borderWidth: 1,
  },
  buttonContainer: {
    marginTop: 20,
    alignItems: 'center',
    borderRadius: 12,
    overflow: 'hidden',
  },
});
