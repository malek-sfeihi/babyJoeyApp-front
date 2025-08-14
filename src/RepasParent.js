import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  RefreshControl,
  Dimensions,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const RepasParent = () => {
  const [repas, setRepas] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await fetch('http://192.168.1.20:8080/api/repass');
      const json = await response.json();
      setRepas(json);
    } catch (e) {
      console.error(e);
    }
    setRefreshing(false);
  }, []);

  useEffect(() => {
    const now = new Date();
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const date = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} • ${now.getHours()}:${now.getMinutes()}`;
    setCurrentDate(date);
    fetchData();
  }, []);

  return (
    <ScrollView
      style={{ backgroundColor: '#F9FAFB' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}
    >
      <View style={styles.container}>
        <View style={styles.dateContainer}>
          <Feather name="calendar" size={16} color="#2563EB" />
          <Text style={styles.dateText}>{currentDate}</Text>
        </View>

        <Text style={styles.title}>Repas proposés pour les enfants</Text>

        {repas.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.nom}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default RepasParent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
    fontStyle: 'italic',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    alignItems: 'center',
  },
  image: {
    width: width * 0.8,
    height: 150,
    borderRadius: 15,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
});
