import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

  

const EnfantScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [fetchdata, setFetchdata] = useState([]);
  const [Data, setData] = useState([]);

  useFocusEffect(
  useCallback(() => {
    fetchData();
  }, [])
);


  const onChangeSearch = (query) => setSearchQuery(query);

  const fetchData = async () => {
    try {
      setData([]); // ← vider les anciennes données
      const res = await fetch('http://192.168.1.20:8080/api/enfants');
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error(error);
    }
  };

  const handleClick = async (id) => {
  await fetch('http://192.168.1.20:8080/api/deleteenfant/' + id, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  alert('Enfant supprimé 🗑️');
  fetchData(); // recharge proprement après suppression
};

 { /*const handleClick = async (id, key) => {
    await fetch('http://192.168.1.20:8080/api/deleteenfant/' + id, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    });
    delete Data[key];
    alert('Enfant supprimé 🗑️');
    setRefreshing(true);
    wait(100).then(() => setRefreshing(false));
  };*/}

  const wait = (timeout) => new Promise((resolve) => setTimeout(resolve, timeout));

    const filteredData = Data.filter(
    (enfant) =>
      enfant.nom.toLowerCase().includes(searchQuery.toLowerCase()) ||
      enfant.prenon.toLowerCase().includes(searchQuery.toLowerCase())
  );


  return (
    <ScrollView
      style={{ backgroundColor: '#fdf2f8' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}
    >
      <View style={styles.row}>
         
        <View style={styles.container}>
          <View style={styles.searchBox}>
            <Image
              style={styles.searchIcon}
              source={{ uri: 'https://img.icons8.com/ios-filled/50/search--v1.png' }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher un enfant..."
              placeholderTextColor="#9ca3af"
              onChangeText={onChangeSearch}
              value={searchQuery}
            />
          </View>

          {filteredData.map((l, i) => (
            <TouchableOpacity
              key={i}
              style={styles.card}
              onPress={() => navigation.navigate('FicheEnfant', { paramKey: l })}
            >
              <Image style={styles.image} source={{ uri: l.imageEnfant }} />
              <View style={styles.cardContent}>
                <Text style={styles.name}>{l.nom} {l.prenon}</Text>
                <View style={styles.buttons}>
                  <TouchableOpacity style={styles.iconButton} onPress={() => handleClick(l.id, i)}>
                    <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/48/trash--v1.png' }} />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('UpdateEnfant', { paramKey: l })}>
                    <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/48/edit--v1.png' }} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default EnfantScreen;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 12,
    alignItems: 'center',
    marginVertical: 20,
    elevation: 3,
  },
  searchIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    tintColor: '#9ca3af',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#f472b6',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    backgroundColor: '#f9fafb',
    padding: 8,
    borderRadius: 8,
  },
  icon: {
    width: 24,
    height: 24,
  },
});
