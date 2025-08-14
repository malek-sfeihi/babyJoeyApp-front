import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  TouchableHighlight,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl
} from 'react-native';

const HealthList = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [fetchdata, setFetchdata] = useState([]);
  const [Data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const onChangeSearch = (query) => setSearchQuery(query);

  async function fetchData() {
    try {
      const response = await fetch('http://192.168.1.20:8080/api/visites');
      const json = await response.json();
      console.log(json);
      setData(json);
    } catch (error) {
      console.error(error);
    }
  }

  const wait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

  const handleClick = async (id, key) => {
    const requestOptionsD = {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
    };

    try {
      await fetch(`http://192.168.1.20:8080/api/deletevisite/${id}`, requestOptionsD);
      alert('Visite supprimée');
      setRefreshing(true);
      wait(100).then(() => {
        fetchData();
        setRefreshing(false);
      });
    } catch (error) {
      console.error(error);
    }
  };

  async function fetchDataById(id) {
    setLoading(true);
    try {
      const response = await fetch(`http://192.168.1.20:8080/api/enfant/${id}`);
      const json = await response.json();
      console.log(json);
      setFetchdata(json);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  }

  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
    >
      <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', flexDirection: 'row', flex: 1 }}>
        <View style={styles.container}>
          {/* Barre de recherche */}
          <View style={styles.formContent}>
            <View style={styles.inputContainer}>
              <Image
                style={[styles.icon, styles.inputIcon]}
                source={{ uri: 'https://png.icons8.com/search/androidL/100/000000' }}
              />
              <TextInput
                style={styles.inputs}
                placeholder="Search"
                underlineColorAndroid="transparent"
                onChangeText={onChangeSearch}
                value={searchQuery}
              />
            </View>
          </View>

          {/* Liste des visites */}
          <View>
            {Data.map((l, i) => (
              <View key={i} style={styles.card}>
                <Image style={styles.image} source={require('./steth.png')} />
                <View style={styles.cardContent}>
                  <Text style={styles.label}>👶 Enfant ID: <Text style={styles.value}>{l.idEnfant}</Text></Text>
                  <Text style={styles.label}>📅 Date: <Text style={styles.value}>{l.dateVisite}</Text></Text>
                  <Text style={styles.label}>📝 Description: <Text style={styles.value}>{l.description}</Text></Text>
                  <Text style={styles.label}>👄 Bouche: <Text style={styles.value}>{l.mouth}</Text></Text>
                  <Text style={styles.label}>👂 Oreilles: <Text style={styles.value}>{l.ears}</Text></Text>
                  <Text style={styles.label}>👃 Nez: <Text style={styles.value}>{l.nose}</Text></Text>
                  <Text style={styles.label}>💉 Vaccin: <Text style={styles.value}>{l.vaccin}</Text></Text>
                  <Text style={styles.label}>🌡 Température: <Text style={styles.value}>{l.temperature} °C</Text></Text>

                  <View style={styles.buttons}>
                    <TouchableHighlight
                      style={[styles.button, styles.view]}
                      onPress={() => handleClick(l.id, i)}
                    >
                      <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/trash' }} />
                    </TouchableHighlight>

                    <TouchableHighlight
                      style={[styles.button, styles.view]}
                      onPress={() => navigation.navigate('UpdateHealth', { paramKey: l })}
                    >
                      <Image style={styles.icon} source={{ uri: 'https://img.icons8.com/color/edit' }} />
                    </TouchableHighlight>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default HealthList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  formContent: {
    flexDirection: 'row',
    marginTop: 30,
  },
  inputContainer: {
    borderBottomColor: '#F5FCFF',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    borderBottomWidth: 1,
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    margin: 10,
  },
  inputs: {
    height: 45,
    marginLeft: 16,
    borderBottomColor: '#FFFFFF',
    flex: 1,
  },
  card: {
    shadowColor: '#00000021',
    borderRadius: 20,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
    marginVertical: 10,
    marginHorizontal: 20,
    backgroundColor: 'white',
    flexDirection: 'row',
    padding: 10,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 10,
    alignSelf: 'center',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 4,
  },
  value: {
    fontWeight: 'bold',
    color: '#111827',
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 10,
  },
  button: {
    height: 35,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    width: 50,
    marginRight: 5,
    backgroundColor: '#EEE',
  },
  icon: {
    width: 20,
    height: 20,
  },
  view: {
    backgroundColor: '#eee',
  },
});
