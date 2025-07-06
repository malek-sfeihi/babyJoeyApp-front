import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ListEnseignant = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('http://192.168.1.17:8080/api/users');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id, index) => {
    try {
      await fetch('http://192.168.1.17:8080/api/deleteuser/' + id, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      alert('Utilisateur supprimé');
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredData = Data.filter(item =>
    `${item.nom} ${item.prenom}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#f5f7fa' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}
    >
      <View style={{ flexDirection: 'row' }}>
      
        <View style={styles.container}>
          <Text style={styles.title}>Liste des Enseignants</Text>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#888" />
            <TextInput
              placeholder="Rechercher un enseignant..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
            />
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddParent')}
          >
            <Ionicons name="person-add" size={20} color="#fff" />
            <Text style={styles.addText}>Ajouter Enseignant</Text>
          </TouchableOpacity>

          {filteredData.map((item, index) => (
            <View key={index} style={styles.card}>
              <Image style={styles.avatar} source={require('./iconu.jpg')} />
              <View style={{ flex: 1, paddingLeft: 12 }}>
                <Text style={styles.name}>{item.nom} {item.prenom}</Text>
                <View style={styles.actions}>
                  <TouchableOpacity
                    onPress={() => handleDelete(item.id, index)}
                    style={[styles.actionButton, { backgroundColor: '#ff5252' }]}
                  >
                    <Ionicons name="trash" size={18} color="#fff" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('UpdateCompte', { paramKey: item })}
                    style={[styles.actionButton, { backgroundColor: '#4caf50' }]}
                  >
                    <Ionicons name="pencil" size={18} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ListEnseignant;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 12,
    color: '#333',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#aaa',
    shadowOpacity: 0.2,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#0077cc',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 20,
  },
  addText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    marginTop: 4,
    marginRight: 10,
    borderRadius: 20,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
