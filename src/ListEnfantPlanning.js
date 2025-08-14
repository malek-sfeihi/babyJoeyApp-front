import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const ListEnfantPlannig = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const response = await fetch('http://192.168.1.20:8080/api/enfants');
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const wait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    wait(500).then(() => setRefreshing(false));
  };

  return (
    <ScrollView
      style={{ backgroundColor: '#F9FAFB' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={styles.container}>
          <Text style={styles.pageTitle}>Liste des enfants</Text>

          {Data.map((l, i) => (
            <TouchableOpacity
              key={i}
              style={styles.card}
              onPress={() => navigation.navigate('AddPlan', { paramKey: l })}
            >
              <Image source={{ uri: l.imageEnfant }} style={styles.avatar} />

              <View style={styles.infoSection}>
                <Text style={styles.name}>{l.nom} {l.prenom}</Text>
                <Text style={styles.subText}>Appuyez pour planifier</Text>
              </View>

              <Feather name="chevron-right" size={24} color="#9CA3AF" />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ListEnfantPlannig;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#111827',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#00000030',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  infoSection: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  subText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
});
