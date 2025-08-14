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
      const res = await fetch(`http://192.168.1.20:8080/api/planningE/${enfant.id}`);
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

  // Fonction pour déterminer la couleur du nom
  const getNameColor = () => {
    const colors = ['#E91E63', '#9C27B0', '#4CAF50', '#FF9800', '#2196F3'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  if (!enfant) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Aucun enfant sélectionné.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      }
    >
      <View style={styles.header}>
        <View style={styles.dateContainer}>
          <Feather name="calendar" size={16} color="#2563EB" />
          <Text style={styles.dateText}>{currentDate}</Text>
        </View>
        <Text style={styles.title}>
          Planning de {enfant.nom} {enfant.prenon}
        </Text>
      </View>

      <View style={styles.listContainer}>
        {data.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="event-note" size={64} color="#CCCCCC" />
            <Text style={styles.emptyText}>Aucun planning trouvé</Text>
            <Text style={styles.emptySubText}>Les plannings apparaîtront ici une fois créés</Text>
          </View>
        ) : (
          data.map((l, i) => (
            <View key={i} style={styles.planningItem}>
              {/* Photo de profil */}
              <View style={styles.avatarContainer}>
                <Image source={{ uri: enfant.imageEnfant }} style={styles.avatar} />
              </View>

              {/* Nom de l'enfant et date */}
              <View style={styles.nameContainer}>
                <Text style={[styles.childName, { color: getNameColor() }]}>
                  {enfant.prenon}
                </Text>
                <Text style={styles.dateText}>{l.date}</Text>
              </View>

              {/* Badges d'horaires */}
              <View style={styles.timeContainer}>
                <View style={styles.timeBadge}>
                  <Text style={styles.timeNumber}>
                    {l.dateariveplanning}
                  </Text>
                  <Text style={styles.timeLabel}>Arrival</Text>
                </View>
                
                <View style={[styles.timeBadge, styles.departureBadge]}>
                  <Text style={styles.timeNumber}>
                    {l.datedepartplanning}
                  </Text>
                  <Text style={styles.timeLabel}>Departure</Text>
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
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginBottom: 15,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111827',
    marginTop: 10,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  planningItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#F0F0F0',
  },
  nameContainer: {
    flex: 1,
    marginLeft: 20,
  },
  childName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBadge: {
    backgroundColor: '#FF8A50',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginLeft: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  departureBadge: {
    backgroundColor: '#FFB366',
  },
  timeNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  timeLabel: {
    color: '#FFFFFF',
    fontSize: 8,
    marginTop: 2,
    opacity: 0.9,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B7280',
    marginTop: 16,
  },
  emptySubText: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: 'bold',
  },
});