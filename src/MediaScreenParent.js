import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { Card } from 'react-native-paper';

const MediaScreenParent = ({ navigation }) => {
  const [Data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const video = useRef(null);
  const [status, setStatus] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch('http://192.168.1.20:8080/api/medias');
      const json = await res.json();
      setData(json);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchData} />}
      style={styles.wrapper}
    >
      <View style={styles.contentWrapper}>
        <View style={styles.container}>
          {/* ✅ Ajout d'un en-tête */}
          <Text style={styles.headerText}>🖼️ Galerie des enfants</Text>

          {Data.map((l, i) => (
            <Card key={i} style={styles.card} mode="elevated">
              <Image source={{ uri: l.gallerie }} style={styles.cardImage} />

              <View style={styles.cardContent}>
                <Text style={styles.title}>{l.titre}</Text>
                <Text style={styles.description}>{l.description}</Text>

                <View style={styles.timeContainer}>
                  <Image
                    style={styles.iconData}
                    source={{ uri: 'https://img.icons8.com/color/96/3498db/calendar.png' }}
                  />
                  <Text style={styles.time}>{l.date}</Text>
                </View>

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => navigation.navigate('MediaDetailA', { paramKey: l })}
                  >
                    <Text style={styles.actionText}>📂 Voir</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default MediaScreenParent;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  contentWrapper: {
    flexDirection: 'row',
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D3557',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D3557',
    marginBottom: 4,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
    textAlign: 'center',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'center',
  },
  iconData: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
  time: {
    fontSize: 13,
    color: '#888',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  actionButton: {
    padding: 10,
    backgroundColor: '#F1FAEE',
    borderRadius: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  actionText: {
    fontWeight: '600',
    color: '#1D3557',
  },
});
