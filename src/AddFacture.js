import React, { useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  Button,
  TouchableOpacity,
} from 'react-native';
import { Card } from 'react-native-paper';

const AddFacture = ({ navigation, route }) => {
  const [idParent, setidParent] = useState(route.params.paramKey);
  const [contenu, setcontenu] = useState('');
  const [monthlyAmount, setmonthlyAmount] = useState('');
  const [date, setdate] = useState('');
  const [statusp, setStatusp] = useState('');

  const formData = new FormData();
  formData.append('status', statusp);
  formData.append('contenu', contenu);
  formData.append('monthlyAmount', monthlyAmount);
  formData.append('Date', date);
  formData.append('idParent', idParent);

  const requestOptions = {
    method: 'POST',
    body: formData,
  };

  const AjouterFacture = async () => {
    fetch(`http://192.168.1.20:8080/api/newfactpaie`, requestOptions)
      .then(response => response.json())
      .then(data => {
        console.log(JSON.stringify(data));
        alert('Facture ajoutée');
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Card style={styles.card}>
        <Text style={styles.title}>Nouvelle facture</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Parent : <Text style={styles.bold}>{idParent}</Text></Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Date du paiement</Text>
          <TextInput
            style={styles.input}
            placeholder="dd/mm/yyyy"
            keyboardType="ascii-capable"
            onChangeText={setdate}
            value={date}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Montant en dinars</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 100.000"
            keyboardType="numeric"
            onChangeText={setmonthlyAmount}
            value={monthlyAmount}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Status du paiement</Text>
          <TextInput
            style={styles.input}
            placeholder="payé / non payé"
            keyboardType="ascii-capable"
            onChangeText={setStatusp}
            value={statusp}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Contenu</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            placeholder="Ex: Frais d'inscription"
            keyboardType="default"
            onChangeText={setcontenu}
            value={contenu}
            multiline
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={AjouterFacture}>
          <Text style={styles.buttonText}>Ajouter la facture</Text>
        </TouchableOpacity>
      </Card>
    </ScrollView>
  );
};

export default AddFacture;

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#F5F5F5',
  },
  card: {
    backgroundColor: '#FFF0DA',
    borderColor: '#FFCC84',
    borderWidth: 2,
    borderRadius: 12,
    padding: 20,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    color: '#ec5990',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 6,
  },
  bold: {
    color: '#222',
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#FFFAF0',
    borderRadius: 10,
    borderColor: '#FFCC84',
    borderWidth: 1,
    padding: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#ec5990',
    marginTop: 20,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
