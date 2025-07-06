import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const CompteDetailParent = ({ route, navigation }) => {
  useEffect(() => {}, []);

  const [nom, setNom] = useState(route.params.paramKey.nom);
  const [prenom, setPrenom] = useState(route.params.paramKey.prenom);
  const [username, setUsername] = useState(route.params.paramKey.username);
  const [email, setEmail] = useState(route.params.paramKey.email);
  const [roles, setRoles] = useState(route.params.paramKey.roles);
  const [numtel, setNumtel] = useState(route.params.paramKey.numtel);
  const [id, setId] = useState(route.params.paramKey.id);

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Avatar & username */}
        <View style={styles.profileCard}>
          <Image style={styles.avatar} source={require('./iconu.png')} />
          <Text style={styles.name}>{username}</Text>
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Informations personnelles</Text>
          <Text style={styles.infoText}>ID : {id}</Text>
          <Text style={styles.infoText}>Nom : {nom}</Text>
          <Text style={styles.infoText}>Prénom : {prenom}</Text>
          <Text style={styles.infoText}>Téléphone : {numtel}</Text>
          <Text style={styles.infoText}>Email : {email}</Text>
          {roles.map((l, i) => (
            <Text key={i} style={styles.infoText}>
              Rôle : {l.name}
            </Text>
          ))}
        </View>

        {/* Buttons si parent */}
        {roles.some((r) => r.name === 'ROLE_PARENT') && (
          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={styles.customButton}
              onPress={() => navigation.navigate('AddEnfant', { paramKey: id })}
            >
              <Text style={styles.buttonText}>Ajouter Enfant</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.customButton}
              onPress={() => navigation.navigate('AddFacture', { paramKey: id })}
            >
              <Text style={styles.buttonText}>Ajouter Facture</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default CompteDetailParent;

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    backgroundColor: '#f2f4f7',
  },
  container: {
    flex: 1,
    alignItems: 'center',
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#008080',
  },
  name: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    elevation: 4,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#008080',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 15,
    color: '#444',
    marginBottom: 8,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    width: '100%',
  },
  customButton: {
    flex: 1,
    backgroundColor: '#008080',
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
