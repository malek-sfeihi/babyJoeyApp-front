import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { AntDesign, Feather } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const ActivityA = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch('http://192.168.1.17:8080/api/activities'); // ⚠️ ajoute http://
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error(e);
    }
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      const now = new Date();
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const date = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} • ${now.getHours()}:${now.getMinutes()}`;
      setCurrentDate(date);

      fetchData();
    }, [fetchData])
  );

  const handleClick = async (id, index) => {
    try {
      await fetch(`http://192.168.1.17:8080/api/deleteactivity/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      Alert.alert("Activité supprimée");
      const updatedData = [...Data];
      updatedData.splice(index, 1);
      setData(updatedData);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: '#F8FAFC' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}
    >
      <View style={styles.wrapper}>
        <View style={styles.container}>
          <Text style={styles.date}>{currentDate}</Text>

          <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddActA')}>
            <AntDesign name="pluscircle" size={50} color="#00B894" />
          </TouchableOpacity>

          {Data.map((act, i) => (
            <View key={i} style={styles.card}>
              <Image source={{ uri: act.imageActivite }} style={styles.image} />
              <Text style={styles.name}>{act.nameActivite}</Text>

              <View style={styles.actions}>
                <TouchableOpacity onPress={() => navigation.navigate('UpdateActivityA', { paramKey: act })}>
                  <Feather name="edit" size={22} color="#00B894" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleClick(act.id, i)}>
                  <Feather name="trash-2" size={22} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ActivityA;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  date: {
    alignSelf: 'flex-end',
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 10,
    fontStyle: 'italic',
  },
  fab: {
    alignSelf: 'center',
    marginVertical: 15,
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
    width: width * 0.7,
    height: 150,
    borderRadius: 15,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
  },
});