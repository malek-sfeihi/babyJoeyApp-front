import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  RefreshControl,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const MediaParent = () => {
  const [medias, setMedias] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchMedias = async () => {
    try {
      const res = await fetch('http://192.168.1.20:8080/api/medias');
      const json = await res.json();
      setMedias(json);
    } catch (err) {
      console.error(err);
    }
    setRefreshing(false);
  };

  useEffect(() => {
    setRefreshing(true);
    fetchMedias();
  }, []);

  return (
    <ScrollView
      style={styles.scroll}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchMedias} />}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Galerie des événements & souvenirs</Text>

        {medias.map((item, index) => (
          <View key={index} style={styles.card}>
            {item.gallerie && (
              <Image source={{ uri: item.gallerie }} style={styles.image} />
            )}
            <Text style={styles.title}>{item.titre}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.date}>{item.date}</Text>

            {/* Si une vidéo est fournie, on peut afficher le lien */}
            {item.video && (
              <Text style={styles.videoLink}>
                📹 Vidéo : {item.video}
              </Text>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default MediaParent;

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: '#F3F4F6',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: '#1D3557',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  image: {
    width: width * 0.85,
    height: 180,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1D3557',
    marginBottom: 6,
    textAlign: 'center',
  },
  desc: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 6,
    textAlign: 'center',
  },
  date: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 8,
  },
  videoLink: {
    fontSize: 13,
    color: '#3B82F6',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});
