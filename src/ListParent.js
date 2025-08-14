import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl,
} from 'react-native';

const ListParent = ({ navigation }) => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const res = await fetch('http://192.168.1.20:8080/api/users');
      const json = await res.json();
      setData(json);
      setFilteredData(json); // initialiser les données filtrées
    } catch (error) {
      console.error(error);
    }
  }

  const handleClick = async (id, key) => {
    await fetch('http://192.168.1.20:8080/api/deleteuser/' + id, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    alert('Utilisateur supprimé');
    fetchData(); // re-fetch
  };

  const onSearch = (query) => {
    setSearchQuery(query);
    const filtered = data.filter((item) =>
      `${item.nom} ${item.prenom}`.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredData(filtered);
  };

  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
      style={{ backgroundColor: '#f4f6fa' }}
    >
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddParent')}
        >
          <Text style={styles.addButtonText}>+ Ajouter</Text>
        </TouchableOpacity>

        <View style={styles.searchContainer}>
          <Image
            source={{ uri: 'https://img.icons8.com/ios-filled/50/000000/search.png' }}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Recherche par nom ou prénom..."
            value={searchQuery}
            onChangeText={onSearch}
            placeholderTextColor="#999"
          />
        </View>

        {filteredData.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.card}
            onPress={() => navigation.navigate('CompteDetailParent', { paramKey: item })}
          >
            <Image style={styles.image} source={require('./iconu.jpg')} />
            <View style={styles.cardContent}>
              <Text style={styles.name}>{item.nom} {item.prenom}</Text>
              <View style={styles.buttons}>
                <TouchableHighlight
                  style={styles.iconButton}
                  onPress={() => handleClick(item.id, i)}
                  underlayColor="#eee"
                >
                  <Image
                    style={styles.icon}
                    source={{ uri: 'https://img.icons8.com/color/48/trash.png' }}
                  />
                </TouchableHighlight>
                <TouchableHighlight
                  style={styles.iconButton}
                  onPress={() => navigation.navigate('UpdateCompte', { paramKey: item })}
                  underlayColor="#eee"
                >
                  <Image
                    style={styles.icon}
                    source={{ uri: 'https://img.icons8.com/color/48/edit.png' }}
                  />
                </TouchableHighlight>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default ListParent;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  addButton: {
    backgroundColor: '#008080',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 20,
    shadowColor: '#00000022',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    tintColor: '#777',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#00000022',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#008080',
    marginBottom: 6,
  },
  buttons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginRight: 12,
    padding: 6,
    borderRadius: 8,
  },
  icon: {
    width: 24,
    height: 24,
  },
});
