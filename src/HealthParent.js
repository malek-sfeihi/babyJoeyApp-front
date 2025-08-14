import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HealthParent = () => {
  const [visites, setVisites] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [parentId, setParentId] = useState(null);
  const [enfants, setEnfants] = useState([]);
  const [idEnfant, setIdEnfant] = useState(null);

  // 1. Récupérer l'ID du parent
  useEffect(() => {
    const fetchParentId = async () => {
      try {
        const id = await AsyncStorage.getItem('userId');
        if (id) {
          setParentId(parseInt(id, 10));
        } else {
          console.error('ID du parent introuvable');
        }
      } catch (error) {
        console.error('Erreur AsyncStorage:', error);
      }
    };
    
    fetchParentId();
  }, []);

  // 2. Récupérer les enfants du parent
  useEffect(() => {
    if (!parentId) return;

    const fetchEnfants = async () => {
      try {
        const response = await fetch(`http://192.168.1.20:8080/api/enfantp/${parentId}`);
        const data = await response.json();
        setEnfants(data);
        
        // Sélectionner le premier enfant par défaut
        if (data.length > 0) {
          setIdEnfant(data[0].id);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des enfants', error);
      }
    };

    fetchEnfants();
  }, [parentId]);

  // 3. Récupérer les visites médicales pour l'enfant sélectionné
  useEffect(() => {
    if (!idEnfant) return;

    const fetchVisites = async () => {
      try {
        setRefreshing(true);
        const response = await fetch(`http://192.168.1.20:8080/api/visites/enfant/${idEnfant}`);
        const data = await response.json();
        setVisites(data);
      } catch (error) {
        console.error('Erreur lors de la récupération des visites', error);
      } finally {
        setRefreshing(false);
        setLoading(false);
      }
    };

    fetchVisites();
  }, [idEnfant]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1CC6AD" />
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: '#F3F4F6' }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => idEnfant && fetchVisites()} />}
    >
      <View style={styles.container}>
        <Text style={styles.header}>Suivi médical de votre enfant</Text>

        {/* Sélecteur d'enfant */}
        {enfants.length > 1 && (
          <View style={styles.selectorContainer}>
            <Text style={styles.selectorLabel}>Sélectionner un enfant:</Text>
            <View style={styles.enfantsContainer}>
              {enfants.map(enfant => (
                <TouchableOpacity
                  key={enfant.id}
                  style={[
                    styles.enfantButton,
                  idEnfant === enfant.id && styles.enfantButtonSelected
                  ]}
                  onPress={() => setIdEnfant(enfant.id)}
                >
                  <Text style={idEnfant === enfant.id ? styles.enfantTextSelected : styles.enfantText}>
                    {enfant.nom}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {visites.length === 0 ? (
          <Text style={styles.emptyText}>Aucune visite médicale trouvée</Text>
        ) : (
          visites.map((visite, index) => (
            <View key={index} style={styles.card}>
              <Image source={require('./steth.png')} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.label}>📅 Date: <Text style={styles.value}>{visite.dateVisite}</Text></Text>
                <Text style={styles.label}>📝 Description: <Text style={styles.value}>{visite.description}</Text></Text>
                <Text style={styles.label}>👄 Bouche: <Text style={styles.value}>{visite.mouth}</Text></Text>
                <Text style={styles.label}>👂 Oreilles: <Text style={styles.value}>{visite.ears}</Text></Text>
                <Text style={styles.label}>👃 Nez: <Text style={styles.value}>{visite.nose}</Text></Text>
                <Text style={styles.label}>💉 Vaccin: <Text style={styles.value}>{visite.vaccin}</Text></Text>
                <Text style={styles.label}>🌡 Température: <Text style={styles.value}>{visite.temperature} °C</Text></Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#1D3557',
  },
  selectorContainer: {
    marginBottom: 20,
  },
  selectorLabel: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '600',
  },
  enfantsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  enfantButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: '#E0E7FF',
    borderRadius: 20,
  },
  enfantButtonSelected: {
    backgroundColor: '#1CC6AD',
  },
  enfantText: {
    color: '#333',
  },
  enfantTextSelected: {
    color: 'white',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    marginRight: 15,
    alignSelf: 'center',
  },
  info: {
    flex: 1,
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
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#999',
  },
});

export default HealthParent;