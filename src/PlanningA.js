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
  
import { Feather, MaterialIcons } from '@expo/vector-icons';

const PlanningA = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const now = new Date();
    setCurrentDate(
      `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`
    );
  }, []);

  const wait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

  const fetchData = async () => {
    try {
      const res = await fetch('http://192.168.1.17:8080/api/plannings');
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    }
    setRefreshing(false);
  };

  const handleClick = async (id, key) => {
    try {
      await fetch('http://192.168.1.17:8080/api/deleteplanning/' + id, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      const updated = [...Data];
      updated.splice(key, 1);
      setData(updated);
      alert('Planning supprimé');
      setRefreshing(true);
      wait(100).then(() => setRefreshing(false));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: '#F9FAFB' }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
    >
      <View style={{ flexDirection: 'row', flex: 1 }}>
 


        <View style={styles.container}>
          <View style={styles.dateContainer}>
            <Feather name="calendar" size={16} color="#2563EB" />
            <Text style={styles.dateText}>{currentDate}</Text>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('ListEnfantPlannig')}>
            <Text style={styles.addButtonText}>+ Ajouter un planning</Text>
          </TouchableOpacity>

          {Data.map((l, i) => (
            <TouchableOpacity
              key={i}
              style={styles.card}
              onPress={() => navigation.navigate('UpdatePlanning', { paramKey: l })}
            >
              <Image source={{ uri: l.imageEnfant }} style={styles.avatar} />

              <View style={styles.cardContent}>
                <Text style={styles.kidName}>{l.nomEnfant} {l.prenomEnfant}</Text>
                <Text style={styles.dayDate}>{l.date}</Text>

                <View style={styles.timeRow}>
                  <MaterialIcons name="access-time" size={18} color="#10B981" />
                  <Text style={styles.timeText}>Arrivée : {l.dateariveplanning}</Text>
                </View>
                <View style={styles.timeRow}>
                  <MaterialIcons name="access-time" size={18} color="#EF4444" />
                  <Text style={styles.timeText}>Sortie : {l.datedepartplanning}</Text>
                </View>

                <TouchableOpacity style={styles.deleteButton} onPress={() => handleClick(l.id, i)}>
                  <Feather name="trash-2" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default PlanningA;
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
  },
  addButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginRight: 15,
    borderColor: '#E5E7EB',
    borderWidth: 1,
  },
  cardContent: {
    flex: 1,
  },
  kidName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  dayDate: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 6,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  timeText: {
    fontSize: 13,
    color: '#374151',
    marginLeft: 6,
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    alignSelf: 'flex-end',
    marginTop: 10,
    padding: 8,
    borderRadius: 8,
  },
});
