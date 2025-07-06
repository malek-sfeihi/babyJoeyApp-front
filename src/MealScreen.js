import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
  
import { Button, Card } from 'react-native-paper';

const MealsScreen = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [currentDate, setCurrentDate] = useState('');
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  useEffect(() => {
    const now = new Date();
    const formattedDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`;
    setCurrentDate(formattedDate);
    fetchData();
  }, []);

  const wait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

  const fetchData = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await fetch('http://192.168.1.17:8080/api/repass');
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error(error);
    }
    setRefreshing(false);
  }, []);

  const handleClick = async (id, index) => {
    try {
      await fetch(`http://192.168.1.17:8080/api/deleterepas/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      Alert.alert("Supprimé", "Le repas a été supprimé avec succès.");
      const updatedData = [...Data];
      updatedData.splice(index, 1);
      setData(updatedData);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: '#F9FAFB' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}
    >
      <View style={styles.screenWrapper}>
         


        <View style={styles.container}>
          <Text style={styles.dateText}>{currentDate}</Text>

          <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddMealsA')}>
            <Text style={styles.addBtnText}>➕ Ajouter un repas</Text>
          </TouchableOpacity>

          {Data.map((item, i) => (
            <Card key={i} style={styles.card}>
              <Card.Content>
                <Text style={styles.cardTitle}>{item.nom}</Text>
                <Text style={styles.cardDesc}>{item.description}</Text>
              </Card.Content>

<Image
  source={{ uri: `http://192.168.1.17:8080/RepasFile/${item.image}` }}
  style={styles.cardImage}
/>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.actionBtn}
                  onPress={() => navigation.navigate('UpdateMeals', { paramKey: item })}
                >
                  <Text style={styles.actionText}>✏️</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: '#F87171' }]}
                  onPress={() => handleClick(item.id, i)}
                >
                  <Text style={styles.actionText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default MealsScreen;
const styles = StyleSheet.create({
  screenWrapper: {
    flexDirection: 'row',
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 12,
    alignSelf: 'flex-end',
  },
  addBtn: {
    backgroundColor: '#10B981',
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    marginBottom: 20,
    backgroundColor: '#FFF',
    borderRadius: 16,
    elevation: 3,
    paddingBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    color: '#111827',
  },
  cardDesc: {
    fontSize: 14,
    color: '#4B5563',
  },
  cardImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginVertical: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    gap: 10,
  },
  actionBtn: {
    backgroundColor: '#60A5FA',
    padding: 8,
    borderRadius: 8,
  },
  actionText: {
    fontSize: 18,
    color: '#FFF',
  },
});
