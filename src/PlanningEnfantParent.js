import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';

const PlanningEnfantParent = ({ route }) => {
  const enfant = route?.params?.enfant;

  const [data, setData] = useState([]);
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
      const res = await fetch(`http://192.168.1.17:8080/api/planningE/${enfant.id}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    }
    setRefreshing(false);
  };

  useEffect(() => {
    if (enfant?.id) {
      fetchData();
    }
  }, []);

  if (!enfant) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Aucun enfant sélectionné.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: '#F9FAFB' }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
    >
      <View style={styles.container}>
        <View style={styles.dateContainer}>
          <Feather name="calendar" size={16} color="#2563EB" />
          <Text style={styles.dateText}>{currentDate}</Text>
        </View>

        <Text style={styles.title}>
          Planning de {enfant.nom} {enfant.prenon}
        </Text>

        {data.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>Aucun planning trouvé</Text>
        ) : (
          data.map((l, i) => (
            <View key={i} style={styles.card}>
              <Image
                source={{ uri: enfant.imageEnfant }}
                style={styles.avatar}
              />
              <View style={styles.cardContent}>
                <Text style={styles.dayDate}>{l.date}</Text>

                <View style={styles.timeRow}>
                  <MaterialIcons name="access-time" size={18} color="#10B981" />
                  <Text style={styles.timeText}>Arrivée : {l.dateariveplanning}</Text>
                </View>
                <View style={styles.timeRow}>
                  <MaterialIcons name="access-time" size={18} color="#EF4444" />
                  <Text style={styles.timeText}>Sortie : {l.datedepartplanning}</Text>
                </View>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

export default PlanningEnfantParent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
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
});
